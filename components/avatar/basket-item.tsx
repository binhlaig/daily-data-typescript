"use client";

import Link from "next/link";
import { TbBasket } from "react-icons/tb";

export default function BasketItem() {
  return (
    <Link
      href="/pay"
      className="relative rounded-full bg-green-100 p-2 text-green-500"
    >
      <TbBasket size={24} />{" "}
      <span className="absolute right-[1px] top-1 h-4 w-4 rounded-full bg-green-500 text-center text-xs font-bold text-white">
        {2}
      </span>
    </Link>
  );
}
