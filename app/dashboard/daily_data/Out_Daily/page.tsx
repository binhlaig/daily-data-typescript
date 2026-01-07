// // "use client";
// // import { BreadCrumbItem } from "@/components/bread-crumb-item";
// // import { InAddForm } from "@/components/Custom UI/Outcome/InAddForm";
// // import { IncomeColumns } from "@/components/Daily/IncomeColunm";
// // import { OutAddForm } from "@/components/Form/OutAddForm";
// // import { Button } from "@/components/ui/button";
// // import { DataTable } from "@/lib/MongoData/DataTable";
// // import Link from "next/link";
// // import { useEffect, useState } from "react";

// // const page =  () => {
// //   const [income, setInCome] = useState([]);

// //   const getIncomeData = async () => {
// //     try {
// //       const res = await fetch("/api/income", { method: "GET" });
// //       const data = await res.json();
// //       setInCome(data);
// //     } catch (err) {
// //       console.log("[In_Data_GET]", err);
// //     }
// //   };
// //   useEffect(() => {
// //     getIncomeData();
// //   }, []);

// //   return (
// //     <div>
// //       <BreadCrumbItem />
// //       {/* <Button className="my-4">
// //         <Link href="/dashboard/daily_data/In_Daily/add">
// //         Add
// //         </Link>

// //       </Button> */}
// //       <InAddForm/>
// //       <DataTable columns={IncomeColumns} data={income} searchKey="company" />
// //     </div>
// //   );
// // };

// // export default page;

// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { BreadCrumbItem } from "@/components/bread-crumb-item";

// import { InAddForm } from "@/components/Custom UI/Outcome/InAddForm";
// import { IncomeColumns } from "@/components/Daily/IncomeColunm";

// import { DataTable } from "@/lib/MongoData/DataTable";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Skeleton } from "@/components/ui/skeleton";

// import { RefreshCw, TrendingUp } from "lucide-react";

// type IncomeRow = {
//   _id?: string;
//   amount?: number;
//   company?: string;
//   bank?: string;
//   date?: string; // ISO
//   month?: string;
//   notice?: string;
// };

// const yen = (n: number) =>
//   `¥ ${new Intl.NumberFormat("ja-JP").format(Math.round(n || 0))}`;

// function safeDateKey(iso?: string) {
//   if (!iso) return null;
//   const d = new Date(iso);
//   if (isNaN(d.getTime())) return null;
//   return d.toISOString().slice(0, 10);
// }

// export default function Page() {
//   const [income, setIncome] = useState<IncomeRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [errMsg, setErrMsg] = useState<string | null>(null);

//   const getIncomeData = async () => {
//     setLoading(true);
//     setErrMsg(null);

//     try {
//       const res = await fetch("/api/income", { method: "GET" });
//       if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
//       const data = await res.json();
//       setIncome(Array.isArray(data) ? data : []);
//     } catch (err: any) {
//       console.log("[In_Data_GET]", err);
//       setErrMsg(err?.message ?? "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getIncomeData();
//   }, []);

//   // ✅ summary cards (Total / Month / Today / Records)
//   const summary = useMemo(() => {
//     const total = income.reduce((s, r) => s + (Number(r.amount) || 0), 0);
//     const count = income.length;

//     const now = new Date();
//     const yyyy = now.getFullYear();
//     const mm = now.getMonth();
//     const todayStr = now.toISOString().slice(0, 10);

//     let todayTotal = 0;
//     let monthTotal = 0;

//     for (const r of income) {
//       const key = safeDateKey(r.date);
//       if (!key) continue;
//       const d = new Date(key);

//       if (key === todayStr) todayTotal += Number(r.amount) || 0;
//       if (d.getFullYear() === yyyy && d.getMonth() === mm)
//         monthTotal += Number(r.amount) || 0;
//     }

//     return { total, monthTotal, todayTotal, count };
//   }, [income]);

//   return (
//     <div className="space-y-4">
//       <BreadCrumbItem />

//       {/* ✅ Header Card (Chart style / green theme for income) */}
//       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//         {/* glow */}
//         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-30 bg-emerald-500/30" />
//         <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full blur-3xl opacity-15 bg-emerald-500/20" />

//         <CardHeader className="pb-3">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <CardTitle className="text-base font-semibold tracking-wide">
//                 Income
//               </CardTitle>
//               <CardDescription className="mt-1 text-xs">
//                 Income list, totals, and table (matches chart design).
//               </CardDescription>

//               {!loading && (
//                 <div className="mt-3 flex flex-wrap gap-2 text-xs">
//                   <Badge variant="secondary" className="rounded-full">
//                     Total:{" "}
//                     <span className="ml-1 font-semibold">{yen(summary.total)}</span>
//                   </Badge>
//                   <Badge variant="secondary" className="rounded-full">
//                     Month:{" "}
//                     <span className="ml-1 font-semibold">
//                       {yen(summary.monthTotal)}
//                     </span>
//                   </Badge>
//                   <Badge variant="secondary" className="rounded-full">
//                     Today:{" "}
//                     <span className="ml-1 font-semibold">{yen(summary.todayTotal)}</span>
//                   </Badge>
//                   <Badge variant="secondary" className="rounded-full">
//                     Records:{" "}
//                     <span className="ml-1 font-semibold">{summary.count}</span>
//                   </Badge>
//                 </div>
//               )}
//             </div>

//             <div className="flex items-center gap-2">
//               <Badge
//                 variant="secondary"
//                 className="gap-1 rounded-full text-emerald-600 dark:text-emerald-400"
//               >
//                 <TrendingUp className="h-3.5 w-3.5" />
//                 Revenue
//               </Badge>

//               {/* ✅ Add income (InAddForm should be dialog trigger inside) */}
//               <InAddForm />

//               <Button variant="outline" onClick={getIncomeData} disabled={loading}>
//                 <RefreshCw
//                   className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
//                 />
//                 Refresh
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//       </Card>

//       {/* ✅ Loading / Error */}
//       {errMsg && (
//         <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
//           {errMsg}
//         </div>
//       )}

//       {/* ✅ Table Card (uses the upgraded DataTable style you already updated) */}
//       <Card className="border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//         <CardHeader className="pb-2">
//           <CardTitle className="text-sm font-semibold tracking-wide">
//             Income Table
//           </CardTitle>
//           <CardDescription className="text-xs">
//             Search by company
//           </CardDescription>
//         </CardHeader>

//         <CardContent>
//           {loading ? (
//             <div className="space-y-2">
//               <Skeleton className="h-10 w-full" />
//               <Skeleton className="h-64 w-full" />
//             </div>
//           ) : (
//             <DataTable columns={IncomeColumns} data={income} searchKey="company" />
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";
import { BreadCrumbItem } from "@/components/bread-crumb-item";

import { InAddForm } from "@/components/Custom UI/Outcome/InAddForm";
import { IncomeColumns } from "@/components/Daily/IncomeColunm";

import { DataTable } from "@/lib/MongoData/DataTable";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { RefreshCw, TrendingUp } from "lucide-react";

type IncomeRow = {
  _id?: string;
  amount?: number;
  company?: string;
  bank?: string;
  date?: string; // ISO
  month?: string;
  notice?: string;
};

const yen = (n: number) =>
  `¥ ${new Intl.NumberFormat("ja-JP").format(Math.round(n || 0))}`;

function safeDateKey(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

export default function Page() {
  const [income, setIncome] = useState<IncomeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const getIncomeData = async () => {
    setLoading(true);
    setErrMsg(null);

    try {
      const res = await fetch("/api/income", { method: "GET" });
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const data = await res.json();
      setIncome(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("[In_Data_GET]", err);
      setErrMsg(err?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getIncomeData();
  }, []);

  // ✅ Summary (Total / Month / Today / Records)
  const summary = useMemo(() => {
    const total = income.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const count = income.length;

    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = now.getMonth();
    const todayStr = now.toISOString().slice(0, 10);

    let todayTotal = 0;
    let monthTotal = 0;

    for (const r of income) {
      const key = safeDateKey(r.date);
      if (!key) continue;
      const d = new Date(key);

      if (key === todayStr) todayTotal += Number(r.amount) || 0;
      if (d.getFullYear() === yyyy && d.getMonth() === mm)
        monthTotal += Number(r.amount) || 0;
    }

    return { total, monthTotal, todayTotal, count };
  }, [income]);

  return (
    <div className="space-y-4">
      <BreadCrumbItem />

      {/* ✅ Header Card (Income green theme) */}
      <Card className="relative overflow-hidden border-border/60 bg-gradient-to-br from-emerald-50/40 via-background to-muted/20 dark:from-emerald-900/20 shadow-sm">
        {/* glow blobs */}
        <div className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-emerald-400/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-base font-semibold tracking-wide">
                Income
              </CardTitle>
              <CardDescription className="mt-1 text-xs">
                Income list, totals and table (matches chart style).
              </CardDescription>

              {/* ✅ Quick badges */}
              {!loading && (
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-background/40 backdrop-blur"
                  >
                    Total:{" "}
                    <span className="ml-1 font-semibold">
                      {yen(summary.total)}
                    </span>
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-background/40 backdrop-blur"
                  >
                    Month:{" "}
                    <span className="ml-1 font-semibold">
                      {yen(summary.monthTotal)}
                    </span>
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-background/40 backdrop-blur"
                  >
                    Today:{" "}
                    <span className="ml-1 font-semibold">
                      {yen(summary.todayTotal)}
                    </span>
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-background/40 backdrop-blur"
                  >
                    Records:{" "}
                    <span className="ml-1 font-semibold">{summary.count}</span>
                  </Badge>
                </div>
              )}
            </div>

            {/* ✅ Actions */}
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="gap-1 rounded-full text-emerald-600 dark:text-emerald-400 bg-background/40 backdrop-blur"
              >
                <TrendingUp className="h-3.5 w-3.5" />
                Revenue
              </Badge>

              {/* ✅ InAddForm (dialog trigger inside component recommended) */}
              <InAddForm />

              <Button
                variant="outline"
                onClick={getIncomeData}
                disabled={loading}
                className="bg-background/40 backdrop-blur"
              >
                <RefreshCw
                  className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* ✅ Error */}
      {errMsg && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
          {errMsg}
        </div>
      )}

      {/* ✅ Table Card (Green glow) */}
      <Card className="relative overflow-hidden border-border/60 bg-gradient-to-br from-emerald-50/30 via-background to-muted/20 dark:from-emerald-900/10 shadow-sm">
        {/* glow blobs */}
        <div className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />

        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold tracking-wide">
            Income Table
          </CardTitle>
          <CardDescription className="text-xs">
            Search by company
          </CardDescription>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : (
            <DataTable
              columns={IncomeColumns}
              data={income}
              searchKey="company" // or "compamy" (depending on your column)
              theme="income"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
