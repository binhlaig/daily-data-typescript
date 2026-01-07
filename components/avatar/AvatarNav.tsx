// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Button } from "../ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
// import { User } from "@prisma/client";


// import { FaMoneyCheckDollar } from "react-icons/fa6";
// import { HiOutlineLockClosed } from "react-icons/hi";
// import { RxDashboard } from "react-icons/rx";
// import { RiMoneyDollarCircleLine } from "react-icons/ri";
// import Link from "next/link";
// import { headers } from "next/headers";
// import { auth } from "@/lib/auth";
// import { redirect } from "next/navigation";
// import LogOutButton from "../header/LogoutButton";

// const AvatarNav = ({ user }: { user: User }) => {
//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="ghost" className=" h-8 w-8 rounded-full">
//           <Avatar className="">
//             <AvatarImage
//               src={(user?.image as string) || "/app-img.png"}
//               alt="binhlaig"
//             />
//             <AvatarFallback>BN</AvatarFallback>
//           </Avatar>
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent className="w-56" align="end" forceMount>
//         <DropdownMenuLabel className="font-normal">
//           <div className="flex flex-col space-y-1">
//             <p className="text-sm font-medium leading-none">{user?.name}</p>
//             <p className="text-xs leading-none text-muted-foreground">
//               {user?.email}
//             </p>
//           </div>
//         </DropdownMenuLabel>
//         <DropdownMenuSeparator />
//         <DropdownMenuItem>Profile</DropdownMenuItem>
//         {user?.role === "ADMIN" && (
//           <>
//             <DropdownMenuItem className="flex gap-2">
//               <HiOutlineLockClosed size={18} />
//               <Link href="/dashboard">Admin </Link>
//             </DropdownMenuItem>
//             <DropdownMenuItem>
//               <FaMoneyCheckDollar size={18} />
//               <Link href="/dashboard/daily_data/Out_Daily">In Daily</Link>
//             </DropdownMenuItem>
//             <DropdownMenuItem className="flex gap-2">
//               <RiMoneyDollarCircleLine size={18} />
//               <Link href="/dashboard/daily_data/In_Daily">Out Come</Link>
//             </DropdownMenuItem>
//           </>
//         )}
//         {user?.role === "USER" && (
//           <DropdownMenuItem className="flex gap-2">
//             <RxDashboard size={18} />
//             <Link href="/">user </Link>
//           </DropdownMenuItem>
//         )}

//         <DropdownMenuItem className="flex gap-2">
//           <LogOutButton withTooltip={false} />
//         </DropdownMenuItem>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// };

// export default AvatarNav;



import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import { FaMoneyCheckDollar } from "react-icons/fa6";
import { HiOutlineLockClosed } from "react-icons/hi";
import { RxDashboard } from "react-icons/rx";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import Link from "next/link";
import LogOutButton from "../header/LogoutButton";

// ✅ local type (Prisma dependency မလို)
type AppUser = {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: "ADMIN" | "USER" | "CASHIER" | string;
};

const AvatarNav = ({ user }: { user: AppUser }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 rounded-full">
          <Avatar>
            <AvatarImage
              src={(user?.image as string) || "/app-img.png"}
              alt="binhlaig"
            />
            <AvatarFallback>BN</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user?.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>

        {user?.role === "ADMIN" && (
          <>
            <DropdownMenuItem className="flex gap-2">
              <HiOutlineLockClosed size={18} />
              <Link href="/dashboard">Admin</Link>
            </DropdownMenuItem>

            <DropdownMenuItem className="flex gap-2">
              <FaMoneyCheckDollar size={18} />
              <Link href="/dashboard/daily_data/Out_Daily">In Daily</Link>
            </DropdownMenuItem>

            <DropdownMenuItem className="flex gap-2">
              <RiMoneyDollarCircleLine size={18} />
              <Link href="/dashboard/daily_data/In_Daily">Out Come</Link>
            </DropdownMenuItem>
          </>
        )}

        {user?.role === "USER" && (
          <DropdownMenuItem className="flex gap-2">
            <RxDashboard size={18} />
            <Link href="/">user</Link>
          </DropdownMenuItem>
        )}

        <DropdownMenuItem className="flex gap-2">
          <LogOutButton withTooltip={false} />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AvatarNav;
