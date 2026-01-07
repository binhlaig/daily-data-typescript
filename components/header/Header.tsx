// import { Role, User } from "@prisma/client";
// import SidebarDrawer from "./sidebar/SidebarDrawer";
// import { auth } from "@/lib/auth";
// import { headers } from "next/headers";
// import AvatarNav from "../avatar/AvatarNav";
// import { IoIosNotifications } from "react-icons/io";
// import BasketItem from "../avatar/basket-item";
// import Sign_in from "../authForm/Sign-in";
// import DialogWrapper from "../avatar/Diloadwrapper";

// const Header = async () => {
//   const h = await headers();
//   const session = await auth.api.getSession({
//     headers: Object.fromEntries(h.entries()),
//   }); // ✅

//   const user = session?.user as User;
//   const role = user?.role as Role;
//   return (
//     <header className="sticky top-0 z-10 rounded-md bg-white shadow-sm dark:bg-black">
//       <nav className="p-4 transition-all">
//         <div className="mx-8 flex flex-wrap items-center justify-between">
//           <div className="flex items-center justify-start">
//             <SidebarDrawer role={role} />
//           </div>
//           <div className="flex items-center space-x-3 md:space-x-6">
//             {user ? (
//               <>
//                 <AvatarNav user={user} />
//                 <IoIosNotifications size={24} />
//                 <BasketItem />
//               </>
//             ) : (
//               <>
//                 <DialogWrapper isBtn btnTitle="Sign In">
//                   <Sign_in />
//                 </DialogWrapper>
//               </>
//             )}
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Header;


import SidebarDrawer from "./sidebar/SidebarDrawer";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import AvatarNav from "../avatar/AvatarNav";
import { IoIosNotifications } from "react-icons/io";
import BasketItem from "../avatar/basket-item";
import Sign_in from "../authForm/Sign-in";
import DialogWrapper from "../avatar/Diloadwrapper";

// ✅ Prisma မသုံးတော့ပဲ local types
type AppRole = "ADMIN" | "USER" | "CASHIER" | string;

type AppUser = {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: AppRole;
};

const Header = async () => {
  // ✅ Next.js 16: headers() is async
  const h = await headers();

  // ✅ better-auth expects HeadersInit
  const session = await auth.api.getSession({
    headers: Object.fromEntries(h.entries()),
  });

  const user = (session?.user ?? null) as AppUser | null;
  const role: AppRole = user?.role ?? "USER";

  return (
    <header className="sticky top-0 z-10 rounded-md bg-white shadow-sm dark:bg-black">
      <nav className="p-4 transition-all">
        <div className="mx-8 flex flex-wrap items-center justify-between">
          <div className="flex items-center justify-start">
            <SidebarDrawer role={role} />
          </div>

          <div className="flex items-center space-x-3 md:space-x-6">
            {user ? (
              <>
                <AvatarNav user={user} />
                <IoIosNotifications size={24} />
                <BasketItem />
              </>
            ) : (
              <DialogWrapper isBtn btnTitle="Sign In">
                <Sign_in />
              </DialogWrapper>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
