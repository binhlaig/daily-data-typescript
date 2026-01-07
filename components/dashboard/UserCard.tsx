// import Image from "next/image"
// import InCount from "../count_up";

// interface UserCardProps {
//   type: string;
//   data : number | string;
// }

// const UserCard = ({type,data}: UserCardProps) => {
//   const date = new Date();
//   return (
//     <div className="rounded-2xl odd:bg-purple-100 even:bg-yellow-100 p-4 flex-1 min-w-[130px]">
      
//     <div className="flex justify-between items-center">
//       <span className="text-[10px] bg-white px-2 py-1 rounded-full text-green-600">
//         {date.getDate()}/{date.getMonth() + 1}/{date.getFullYear()}
//       </span>
//       <Image src="/more.png" alt="" width={20} height={20} />

//     </div>
//     <h1 className="text-xl font-semibold my-4">
//       <InCount data={data} />
//     </h1>
//     <h2 className="capitalize text-sm font-medium text-gray-500">{type}s</h2>
//   </div>
//   )
// }

// export default UserCard




"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import InCount from "../count_up";

interface UserCardProps {
  type: string;
  data: number | string;
}

export default function UserCard({ type, data }: UserCardProps) {
  const [dateStr, setDateStr] = useState<string>("");

  useEffect(() => {
    const d = new Date();
    setDateStr(`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`);
  }, []);

  return (
    <div className="rounded-2xl odd:bg-purple-100 even:bg-yellow-100 p-4 flex-1 min-w-[130px]">
      <div className="flex justify-between items-center">
        <span className="text-[10px] bg-white px-2 py-1 rounded-full text-green-600">
          {dateStr || "—/—/—"} {/* ✅ SSR/CSR mismatch မဖြစ် */}
        </span>

        <Image src="/more.png" alt="" width={20} height={20} />
      </div>

      <h1 className="text-xl font-semibold my-4">
        <InCount data={data} />
      </h1>

      <h2 className="capitalize text-sm font-medium text-gray-500">{type}s</h2>
    </div>
  );
}
