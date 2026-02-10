
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import InCount from "../count_up";
import { cn } from "@/lib/utils";

interface UserCardProps {
  type: string;
  data: number | string;
}

const THEME_BY_TYPE: Record<
  string,
  {
    dot: string;
    overlay: string;
    badge: string;
  }
> = {
  income: {
    dot: "bg-emerald-500",
    overlay: "from-emerald-500/10",
    badge: "text-emerald-600 border-emerald-200 dark:text-emerald-400 dark:border-emerald-900",
  },
  outcome: {
    dot: "bg-rose-500",
    overlay: "from-rose-500/10",
    badge: "text-rose-600 border-rose-200 dark:text-rose-400 dark:border-rose-900",
  },
  save: {
    dot: "bg-sky-500",
    overlay: "from-sky-500/10",
    badge: "text-sky-600 border-sky-200 dark:text-sky-400 dark:border-sky-900",
  },
  support: {
    dot: "bg-violet-500",
    overlay: "from-violet-500/10",
    badge: "text-violet-600 border-violet-200 dark:text-violet-400 dark:border-violet-900",
  },
};

export default function UserCard({ type, data }: UserCardProps) {
  const [dateStr, setDateStr] = useState<string>("");

  useEffect(() => {
    const d = new Date();
    setDateStr(`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`);
  }, []);

  const key = type.toLowerCase();
  const theme = THEME_BY_TYPE[key] ?? THEME_BY_TYPE.support;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-4 flex-1 min-w-[160px]",
        "bg-white border border-gray-200 shadow-sm",
        "dark:bg-gray-900 dark:border-gray-800 dark:shadow-black/30",
        "transition-all duration-300 hover:shadow-md"
      )}
    >
      {/* subtle gradient overlay */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent",
          theme.overlay
        )}
      />

      {/* Header */}
      <div className="relative flex justify-between items-center">
        <span
          className={cn(
            "text-[10px] px-2 py-1 rounded-full border bg-white",
            "dark:bg-gray-950",
            theme.badge
          )}
        >
          {dateStr || "—/—/—"}
        </span>

        <Image
          src="/more.png"
          alt="more"
          width={18}
          height={18}
          className="opacity-70 dark:invert"
        />
      </div>

      {/* Value */}
      <div className="relative mt-4">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 leading-none">
          <InCount data={data} />
        </h1>

        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Total {type}
        </p>
      </div>

      {/* Footer */}
      <div className="relative mt-3 flex items-center justify-between">
        <h2 className="capitalize text-sm font-medium text-gray-700 dark:text-gray-300">
          {type}
        </h2>

        {/* status dot */}
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full",
            theme.dot
          )}
        />
      </div>
    </div>
  );
}
