// "use client";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import { OutComeType } from "@/types/type";
// import { ColumnDef } from "@tanstack/react-table";
// import { ArrowUpDown, MoreHorizontal } from "lucide-react";
// import Link from "next/link";
// import dayjs from "dayjs";
// import Delete from "@/components/Custom UI/Delete";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger
// } from "@/components/ui/dropdown-menu";
// import Delete_Out from "@/components/Custom UI/Outcome/Delete_Out";

// export const columns: ColumnDef<OutComeType>[] = [

//   {
//     accessorKey: "date",

//     header: "Date",
//     cell: ({ row }) => (
//       <div>
//         {dayjs(row.original.date).format("DD-MM-YYYY")}
//       </div>

//     ),
//   },
//   {
//     accessorKey: "shop",
//     header: ({ column }) => (
//       <Button
//         variant="ghost"
//         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
//       >
//         Shop
//         <ArrowUpDown className="ml-2 h-4 w-4" />
//       </Button>
//     ),
//   },
//   {
//     accessorKey: "amount",
//     header: "Amount",
//     cell: ({ row }) => (
//       <Link href="/" className="hover:text-red-600">
//         {row.original.amount} ¥
//       </Link>
//     ),
//   },
//   {
//     accessorKey: "bank",
//     header: "Bank"
//   },
//   {
//     accessorKey: "notice",
//     header: "Notice"
//   },

//   {
//     accessorKey: "createdAt",
//     header: "Created",
//     cell: ({ row }) => (
//       <div>{dayjs(row.original.createdAt).format("DD-MM-YYYY : HH:mm:ss")}</div>
//     ),
//   },
//   {
//     header: "Actions",
//     cell: ({ row }) => {
//       return (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="h-8 w-8 p-0">
//               <span className="sr-only">Open menu</span>
//               <MoreHorizontal className="h-4 w-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuLabel>Actions</DropdownMenuLabel>
//             <DropdownMenuSeparator />
//             <DropdownMenuLabel>
//               <>
//                 <Delete_Out id={row.original._id} /> &nbsp;
//                 <span className="text-sm text-red-700">Delete</span>
//               </>

//             </DropdownMenuLabel>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem className="cursor-pointer">
//               Suspend User
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       );
//     },
//   },
// ];

"use client";

import { ColumnDef } from "@tanstack/react-table";
import dayjs from "dayjs";
import Link from "next/link";
import { ArrowUpDown, MoreHorizontal, Trash2 } from "lucide-react";

import { OutComeType } from "@/types/type";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Delete_Out from "@/components/Custom UI/Outcome/Delete_Out";

const yen = (n: any) =>
  `¥ ${new Intl.NumberFormat("ja-JP").format(Number(n ?? 0) || 0)}`;

export const columns: ColumnDef<OutComeType>[] = [
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      const d = row.original.date;
      return (
        // <Badge className="rounded-full bg-background/40 backdrop-blur border border-border/60">
        //   {d ? dayjs(d).format("DD-MM-YYYY") : "-"}
        // </Badge>

        <Badge className="rounded-full border border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300 shadow-sm">
          {d ? dayjs(d).format("DD-MM-YYYY") : "-"}
        </Badge>
      );
    },
  },

  {
    accessorKey: "shop",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="px-2 rounded-full hover:bg-rose-500/10"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Shop
        <ArrowUpDown className="ml-2 h-4 w-4 opacity-70" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="max-w-[220px] truncate text-sm font-medium">
        {row.original.shop ?? "-"}
      </div>
    ),
  },

  {
    accessorKey: "amount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="px-2 rounded-full hover:bg-rose-500/10"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Amount
        <ArrowUpDown className="ml-2 h-4 w-4 opacity-70" />
      </Button>
    ),
    cell: ({ row }) => (
      <Link
        href="/"
        className="inline-flex items-center rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-sm font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/15 transition"
      >
        {yen(row.original.amount)}
      </Link>
    ),
  },

  {
    accessorKey: "bank",
    header: "Bank",
    cell: ({ row }) => (
      <div className="max-w-[180px] truncate text-sm text-foreground/90">
        {row.original.bank ?? "-"}
      </div>
    ),
  },

  {
    accessorKey: "notice",
    header: "Notice",
    cell: ({ row }) => (
      <div className="max-w-[260px] truncate text-sm text-muted-foreground">
        {row.original.notice ?? "-"}
      </div>
    ),
  },

  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => {
      const c = row.original.createdAt;
      return (
        <div className="text-xs text-muted-foreground">
          {c ? dayjs(c).format("DD-MM-YYYY • HH:mm:ss") : "-"}
        </div>
      );
    },
  },

  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const id = row.original._id;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-9 w-9 rounded-full border border-border/60 bg-background/40 backdrop-blur p-0 hover:bg-background/60"
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-44 rounded-xl border-border/60 bg-background/70 backdrop-blur"
          >
            {/* Delete */}
            <DropdownMenuItem
              className="cursor-pointer gap-2 text-rose-600 focus:text-rose-600"
              onSelect={(e) => e.preventDefault()}
            >
              <Trash2 className="h-4 w-4" />
              <span className="flex-1">Delete</span>
              <span className="ml-auto">
                <Delete_Out id={id} />
              </span>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="cursor-pointer text-muted-foreground">
              Suspend (placeholder)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
