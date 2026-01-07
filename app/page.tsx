// import Header from "@/components/header/Header";
// import InstructorList from "@/components/instructor/InstructorList";
// import { auth } from "@/lib/auth";
// import { headers } from "next/headers";
// import Link from "next/link";
// import { redirect } from "next/navigation";

// export default async function Home() {
//   const h = await headers(); // ✅ Next.js 16: async
//   const session = await auth.api.getSession({
//     headers: Object.fromEntries(h.entries()), // ✅ HeadersInit
//   });
//   if (!session) {
//     return redirect("/sign-in");
//   }
//   return (
//     <div>
//       <Header />
//       <InstructorList />
//     </div>
//   );
// }


import React from 'react'

const page = () => {
  return (
    <div>
      Home page 
    </div>
  )
}

export default page
