import Menu_form from "@/components/menu/MenuForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";


const page = async() => {

  const h = await headers(); // ✅ Next.js 16: async
  const session = await auth.api.getSession({
    headers: Object.fromEntries(h.entries()), // ✅ HeadersInit
  });
  
  const currentUser = session?.user;
  const id = String(currentUser?.id)
  return (
    <div className="">
      <Menu_form userId={id}/>
    </div>
  );
};

export default page;
