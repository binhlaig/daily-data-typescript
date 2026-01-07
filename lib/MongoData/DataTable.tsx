// // "use client";

// // import {
// //   ColumnDef,
// //   flexRender,
// //   getCoreRowModel,
// //   useReactTable,
// //   ColumnFiltersState,
// //   getFilteredRowModel,
// //   getPaginationRowModel,
// //   getSortedRowModel,
// //   VisibilityState,
// //   SortingState,
// // } from "@tanstack/react-table";
// // import {
// //     DropdownMenu,
// //     DropdownMenuCheckboxItem,
// //     DropdownMenuContent,
// //     DropdownMenuTrigger,
// //   } from "@/components/ui/dropdown-menu";

// // import {
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableHead,
// //   TableHeader,
// //   TableRow,
// // } from "@/components/ui/table";
// // import { useState } from "react";
// // import { Input } from "@/components/ui/input";
// // import { DataTablePagination } from "@/components/table/DataTablePagination";
// // import { Button } from "@/components/ui/button";
// // import { RxMixerHorizontal } from "react-icons/rx";

// // interface DataTableProps<TData, TValue> {
// //   columns: ColumnDef<TData, TValue>[];
// //   data: TData[];
// //   searchKey: string;
// // }

// // export function DataTable<TData, TValue>({
// //   columns,
// //   data,
// //   searchKey,
// // }: DataTableProps<TData, TValue>) {
// //   const [sorting, setSorting] = useState<SortingState>([]);
// //   const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
// //   const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
// //   // const [rowSelection, setRowSelection] = useState({});

// //   const table = useReactTable({
// //     data,
// //     columns,
// //     getCoreRowModel: getCoreRowModel(),
// //     getPaginationRowModel: getPaginationRowModel(),
// //     onSortingChange: setSorting,
// //     getSortedRowModel: getSortedRowModel(),
// //     onColumnFiltersChange: setColumnFilters,
// //     getFilteredRowModel: getFilteredRowModel(),
// //     onColumnVisibilityChange: setColumnVisibility,
// //     state: {
// //       sorting,
// //       columnFilters,
// //       columnVisibility,
// //       // rowSelection,
// //     },
// //   });

// //   return (
// //     <div className="py-5">
// //       {/**search    */}
// //       <div className="flex flex-col my-4  gap-4 justify-start md:flex-row  md:justify-between ">
// //         <Input
// //           placeholder={`Search by ${searchKey}...`}
// //           value={
// //             (table.getColumn(`${searchKey}`)?.getFilterValue() as string) ?? ""
// //           }
// //           onChange={(event) =>
// //             table.getColumn(`${searchKey}`)?.setFilterValue(event.target.value)
// //           }
// //           className="max-w-sm"
// //         />

// //         {/**View  */}
// //         <DropdownMenu>
// //           <DropdownMenuTrigger asChild>
// //             <Button variant="outline" className="max-w-xs">
// //               <RxMixerHorizontal /> View
// //             </Button>
// //           </DropdownMenuTrigger>
// //           <DropdownMenuContent align="end">
// //             {table
// //               .getAllColumns()
// //               .filter((column) => column.getCanHide())
// //               .map((column) => {
// //                 return (
// //                   <DropdownMenuCheckboxItem
// //                     key={column.id}
// //                     className="capitalize"
// //                     checked={column.getIsVisible()}
// //                     onCheckedChange={(value) =>
// //                       column.toggleVisibility(!!value)
// //                     }
// //                   >
// //                     {column.id}
// //                   </DropdownMenuCheckboxItem>
// //                 );
// //               })}
// //           </DropdownMenuContent>
// //         </DropdownMenu>
// //       </div>

// //       {/**view Table */}
// //       <div className="  rounded-md   bg-white dark:bg-black">
// //         <Table>
// //           <TableHeader className="sticky top-0 z-10 bg-white  dark:bg-slate-900">
// //             {table.getHeaderGroups().map((headerGroup) => (
// //               <TableRow key={headerGroup.id}>
// //                 {headerGroup.headers.map((header) => {
// //                   return (
// //                     <TableHead key={header.id}>
// //                       {header.isPlaceholder
// //                         ? null
// //                         : flexRender(
// //                             header.column.columnDef.header,
// //                             header.getContext()
// //                           )}
// //                     </TableHead>
// //                   );
// //                 })}
// //               </TableRow>
// //             ))}
// //           </TableHeader>
// //           <TableBody>
// //             {table.getRowModel().rows?.length ? (
// //               table.getRowModel().rows.map((row) => (
// //                 <TableRow
// //                   key={row.id}
// //                   data-state={row.getIsSelected() && "selected"}
// //                 >
// //                   {row.getVisibleCells().map((cell) => (
// //                     <TableCell key={cell.id}>
// //                       {flexRender(
// //                         cell.column.columnDef.cell,
// //                         cell.getContext()
// //                       )}
// //                     </TableCell>
// //                   ))}
// //                 </TableRow>
// //               ))
// //             ) : (
// //               <TableRow>
// //                 <TableCell
// //                   colSpan={columns.length}
// //                   className="h-24 text-center"
// //                 >
// //                   No results.
// //                 </TableCell>
// //               </TableRow>
// //             )}
// //           </TableBody>
// //         </Table>
// //         {/* Row Count & Pagination  */}
// //         <DataTablePagination table={table} />
// //       </div>
// //     </div>
// //   );
// // }







// "use client";

// import {
//   ColumnDef,
//   flexRender,
//   getCoreRowModel,
//   useReactTable,
//   ColumnFiltersState,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   VisibilityState,
//   SortingState,
// } from "@tanstack/react-table";

// import {
//   DropdownMenu,
//   DropdownMenuCheckboxItem,
//   DropdownMenuContent,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// import { useState } from "react";
// import { Input } from "@/components/ui/input";
// import { DataTablePagination } from "@/components/table/DataTablePagination";
// import { Button } from "@/components/ui/button";
// import { RxMixerHorizontal } from "react-icons/rx";
// import { Search } from "lucide-react";
// import { cn } from "@/lib/utils";

// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[];
//   data: TData[];
//   searchKey: string;
// }

// export function DataTable<TData, TValue>({
//   columns,
//   data,
//   searchKey,
// }: DataTableProps<TData, TValue>) {
//   const [sorting, setSorting] = useState<SortingState>([]);
//   const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
//   const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     onSortingChange: setSorting,
//     getSortedRowModel: getSortedRowModel(),
//     onColumnFiltersChange: setColumnFilters,
//     getFilteredRowModel: getFilteredRowModel(),
//     onColumnVisibilityChange: setColumnVisibility,
//     state: { sorting, columnFilters, columnVisibility },
//   });

//   return (
//     <div className="space-y-4">

//       {/* 🔍 Search + View controls */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <div className="relative max-w-sm">
//           <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
//           <Input
//             placeholder={`Search ${searchKey}...`}
//             value={
//               (table.getColumn(searchKey)?.getFilterValue() as string) ?? ""
//             }
//             onChange={(e) =>
//               table.getColumn(searchKey)?.setFilterValue(e.target.value)
//             }
//             className="pl-9 bg-background/40 backdrop-blur border-border/60"
//           />
//         </div>

//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               className="gap-2 rounded-full bg-background/40 backdrop-blur"
//             >
//               <RxMixerHorizontal className="text-lg" />
//               View
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="rounded-xl backdrop-blur">
//             {table
//               .getAllColumns()
//               .filter((column) => column.getCanHide())
//               .map((column) => (
//                 <DropdownMenuCheckboxItem
//                   key={column.id}
//                   checked={column.getIsVisible()}
//                   onCheckedChange={(v) => column.toggleVisibility(!!v)}
//                   className="capitalize"
//                 >
//                   {column.id}
//                 </DropdownMenuCheckboxItem>
//               ))}
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       {/* 📊 Table Glass Card */}
//       <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-md">

//         {/* red glow for outcome */}
//         <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-red-500/30 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-24 -left-24 h-40 w-40 rounded-full bg-red-500/20 blur-3xl" />

//         <Table>
//           <TableHeader className="sticky top-0 z-10 backdrop-blur bg-background/60 border-b border-border/50">
//             {table.getHeaderGroups().map((hg) => (
//               <TableRow key={hg.id}>
//                 {hg.headers.map((header) => (
//                   <TableHead key={header.id} className="text-xs uppercase tracking-wide">
//                     {header.isPlaceholder
//                       ? null
//                       : flexRender(header.column.columnDef.header, header.getContext())}
//                   </TableHead>
//                 ))}
//               </TableRow>
//             ))}
//           </TableHeader>

//           <TableBody>
//             {table.getRowModel().rows.length ? (
//               table.getRowModel().rows.map((row) => (
//                 <TableRow
//                   key={row.id}
//                   className="transition hover:bg-red-500/5 hover:shadow-inner"
//                 >
//                   {row.getVisibleCells().map((cell) => (
//                     <TableCell key={cell.id} className="py-3">
//                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={columns.length} className="h-24 text-center">
//                   No results.
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>

//         {/* Pagination bar */}
//         <div className="border-t border-border/50 bg-background/40 backdrop-blur">
//           <DataTablePagination table={table} />
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnFiltersState,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  VisibilityState,
  SortingState,
} from "@tanstack/react-table";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { DataTablePagination } from "@/components/table/DataTablePagination";
import { Button } from "@/components/ui/button";
import { RxMixerHorizontal } from "react-icons/rx";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "income" | "outcome";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey: string;
  theme?: Theme;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  theme = "outcome",
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: { sorting, columnFilters, columnVisibility },
  });

  // ✅ Theme styles
  const themeGlow = theme === "income" ? "bg-emerald-500/25" : "bg-red-500/30";
  const themeGlow2 = theme === "income" ? "bg-emerald-400/15" : "bg-red-500/20";
  const hoverRow =
    theme === "income" ? "hover:bg-emerald-500/5" : "hover:bg-red-500/5";

  // ✅ SAFEST: do NOT call table.getColumn(searchKey)
  // instead check ids from getAllColumns()
  const columnIds = useMemo(
    () => table.getAllColumns().map((c) => c.id),
    [table]
  );

  const resolvedSearchKey = useMemo(() => {
    if (columnIds.includes(searchKey)) return searchKey;

    // fallback: first visible & filterable column
    const fallback = table
      .getAllColumns()
      .find((c) => c.getCanFilter() && c.getIsVisible());

    return fallback?.id ?? "";
  }, [columnIds, searchKey, table]);

  // current search value
  const filterValue = useMemo(() => {
    const f = columnFilters.find((x) => x.id === resolvedSearchKey);
    return (f?.value as string) ?? "";
  }, [columnFilters, resolvedSearchKey]);

  return (
    <div className="space-y-4">
      {/* Search + View */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder={
              resolvedSearchKey
                ? `Search ${resolvedSearchKey}...`
                : "Search disabled"
            }
            value={filterValue}
            disabled={!resolvedSearchKey}
            onChange={(e) => {
              if (!resolvedSearchKey) return;
              setColumnFilters((prev) => {
                const next = prev.filter((x) => x.id !== resolvedSearchKey);
                const v = e.target.value;
                if (!v) return next;
                return [...next, { id: resolvedSearchKey, value: v }];
              });
            }}
            className={cn(
              "pl-9 bg-background/40 backdrop-blur border-border/60",
              !resolvedSearchKey && "opacity-60"
            )}
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="gap-2 rounded-full bg-background/40 backdrop-blur"
            >
              <RxMixerHorizontal className="text-lg" />
              View
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="rounded-xl backdrop-blur">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(v) => column.toggleVisibility(!!v)}
                  className="capitalize"
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Table Card */}
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-md">
        <div
          className={cn(
            "pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl",
            themeGlow
          )}
        />
        <div
          className={cn(
            "pointer-events-none absolute -bottom-28 -left-28 h-60 w-60 rounded-full blur-3xl",
            themeGlow2
          )}
        />

        <Table>
          <TableHeader className="sticky top-0 z-10 backdrop-blur bg-background/60 border-b border-border/50">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-xs uppercase tracking-wide text-muted-foreground"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className={cn("transition", hoverRow)}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="border-t border-border/50 bg-background/40 backdrop-blur">
          <DataTablePagination table={table} />
        </div>
      </div>
    </div>
  );
}
