// // // // "use client";
// // // // import { BreadCrumbItem } from "@/components/bread-crumb-item";
// // // // import { DataTable } from "@/lib/MongoData/DataTable";
// // // // import { columns } from "@/lib/MongoData/OutcomeColunm";
// // // // import React, { useEffect, useState } from "react";
// // // // import { OutAddForm } from "@/components/Form/OutAddForm";

// // // // const page = () => {
// // // //   const [collections, setCollections] = useState([]);

// // // //   const getCollections = async () => {
// // // //     try {
// // // //       const res = await fetch("/api/outcome", {
// // // //         method: "GET",
// // // //       });
// // // //       const data = await res.json();
// // // //       setCollections(data);
// // // //     } catch (err) {
// // // //       console.log("[collections_GET]", err);
// // // //     }
// // // //   };
// // // //   useEffect(() => {
// // // //     getCollections();
// // // //   }, []);

// // // //   return (
// // // //     <div>
// // // //       <BreadCrumbItem />
// // // //       <OutAddForm />
// // // //       <DataTable columns={columns} data={collections} searchKey="shop" />
// // // //     </div>
// // // //   );
// // // // };

// // // // export default page;

// // // "use client";

// // // import React, { useEffect, useMemo, useState } from "react";
// // // import { BreadCrumbItem } from "@/components/bread-crumb-item";
// // // import { DataTable } from "@/lib/MongoData/DataTable";
// // // import { columns } from "@/lib/MongoData/OutcomeColunm";
// // // import { OutAddForm } from "@/components/Form/OutAddForm";

// // // // shadcn/ui (ရှိရင်)
// // // import { Button } from "@/components/ui/button";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { Skeleton } from "@/components/ui/skeleton";
// // // import { RefreshCw } from "lucide-react";

// // // type OutcomeRow = {
// // //   _id?: string;
// // //   amount?: number;
// // //   shop?: string;
// // //   category?: string;
// // //   payment?: string;
// // //   date?: string; // ISO
// // //   note?: string;
// // // };

// // // const Page = () => {
// // //   const [collections, setCollections] = useState<OutcomeRow[]>([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [errMsg, setErrMsg] = useState<string | null>(null);

// // //   const getCollections = async () => {
// // //     setLoading(true);
// // //     setErrMsg(null);

// // //     try {
// // //       const res = await fetch("/api/outcome", { method: "GET" });
// // //       if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
// // //       const data = await res.json();
// // //       setCollections(Array.isArray(data) ? data : []);
// // //     } catch (err: any) {
// // //       console.log("[collections_GET]", err);
// // //       setErrMsg(err?.message ?? "Something went wrong");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     getCollections();
// // //   }, []);

// // //   // ✅ Summary 계산
// // //   const summary = useMemo(() => {
// // //     const total = collections.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
// // //     const count = collections.length;

// // //     // today & this month
// // //     const now = new Date();
// // //     const yyyy = now.getFullYear();
// // //     const mm = now.getMonth();

// // //     const todayStr = now.toISOString().slice(0, 10);

// // //     let todayTotal = 0;
// // //     let monthTotal = 0;

// // //     for (const r of collections) {
// // //       const d = r.date ? new Date(r.date) : null;
// // //       if (!d || isNaN(d.getTime())) continue;

// // //       const dayStr = d.toISOString().slice(0, 10);
// // //       if (dayStr === todayStr) todayTotal += Number(r.amount) || 0;
// // //       if (d.getFullYear() === yyyy && d.getMonth() === mm) monthTotal += Number(r.amount) || 0;
// // //     }

// // //     return { total, count, todayTotal, monthTotal };
// // //   }, [collections]);

// // //   const yen = (n: number) =>
// // //     `¥ ${new Intl.NumberFormat("ja-JP").format(Math.round(n || 0))}`;

// // //   return (
// // //     <div className="space-y-4">
// // //       <BreadCrumbItem />

// // //       {/* ✅ Header actions */}
// // //       <div className="flex items-center justify-between gap-3">
// // //         <div>
// // //           <h1 className="text-xl font-semibold">Outcome</h1>
// // //           <p className="text-sm text-muted-foreground">
// // //             Expenses list, filters, and totals.
// // //           </p>
// // //         </div>

// // //         <Button variant="outline" onClick={getCollections} disabled={loading}>
// // //           <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
// // //           Refresh
// // //         </Button>
// // //       </div>

// // //       {/* ✅ Summary Cards */}
// // //       <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
// // //         <Card>
// // //           <CardHeader className="pb-2">
// // //             <CardTitle className="text-sm text-muted-foreground">Total</CardTitle>
// // //           </CardHeader>
// // //           <CardContent className="text-2xl font-bold">
// // //             {loading ? <Skeleton className="h-7 w-28" /> : yen(summary.total)}
// // //           </CardContent>
// // //         </Card>

// // //         <Card>
// // //           <CardHeader className="pb-2">
// // //             <CardTitle className="text-sm text-muted-foreground">This month</CardTitle>
// // //           </CardHeader>
// // //           <CardContent className="text-2xl font-bold">
// // //             {loading ? <Skeleton className="h-7 w-28" /> : yen(summary.monthTotal)}
// // //           </CardContent>
// // //         </Card>

// // //         <Card>
// // //           <CardHeader className="pb-2">
// // //             <CardTitle className="text-sm text-muted-foreground">Today</CardTitle>
// // //           </CardHeader>
// // //           <CardContent className="text-2xl font-bold">
// // //             {loading ? <Skeleton className="h-7 w-28" /> : yen(summary.todayTotal)}
// // //           </CardContent>
// // //         </Card>

// // //         <Card>
// // //           <CardHeader className="pb-2">
// // //             <CardTitle className="text-sm text-muted-foreground">Records</CardTitle>
// // //           </CardHeader>
// // //           <CardContent className="text-2xl font-bold">
// // //             {loading ? <Skeleton className="h-7 w-16" /> : summary.count}
// // //           </CardContent>
// // //         </Card>
// // //       </div>

// // //       {/* ✅ Add Form */}
// // //       <OutAddForm />

// // //       {/* ✅ Error */}
// // //       {errMsg && (
// // //         <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm">
// // //           {errMsg}
// // //         </div>
// // //       )}

// // //       {/* ✅ Table */}
// // //       {loading ? (
// // //         <div className="space-y-2">
// // //           <Skeleton className="h-10 w-full" />
// // //           <Skeleton className="h-64 w-full" />
// // //         </div>
// // //       ) : (
// // //         <DataTable
// // //           columns={columns}
// // //           data={collections}
// // //           searchKey="shop"
// // //           // ✅ DataTable က support လုပ်ရင်: placeholder, toolbar, etc ထပ်ထည့်
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Page;

// // "use client";

// // import React, { useEffect, useMemo, useState } from "react";
// // import { BreadCrumbItem } from "@/components/bread-crumb-item";
// // import { OutAddForm } from "@/components/Form/OutAddForm";
// // import { DataTable } from "@/lib/MongoData/DataTable";
// // import { columns } from "@/lib/MongoData/OutcomeColunm";

// // import { Button } from "@/components/ui/button";
// // import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// // import { Badge } from "@/components/ui/badge";
// // import { Skeleton } from "@/components/ui/skeleton";

// // import { RefreshCw, TrendingDown } from "lucide-react";
// // import ChartBox from "@/app/charts/ChartBox";

// // // ✅ ChartBox reuse (path ကို မင်း project အတိုင်းပြင်)

// // type OutcomeRow = {
// //   _id?: string;
// //   amount?: number;
// //   shop?: string;
// //   category?: string;
// //   payment?: string;
// //   date?: string; // ISO
// //   note?: string;
// // };

// // const yen = (n: number) => `¥ ${new Intl.NumberFormat("ja-JP").format(Math.round(n || 0))}`;

// // function safeDateKey(iso?: string) {
// //   if (!iso) return null;
// //   const d = new Date(iso);
// //   if (isNaN(d.getTime())) return null;
// //   return d.toISOString().slice(0, 10); // YYYY-MM-DD
// // }

// // export default function OutcomePage() {
// //   const [collections, setCollections] = useState<OutcomeRow[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [errMsg, setErrMsg] = useState<string | null>(null);

// //   const getCollections = async () => {
// //     setLoading(true);
// //     setErrMsg(null);
// //     try {
// //       const res = await fetch("/api/outcome", { method: "GET" });
// //       if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
// //       const data = await res.json();
// //       setCollections(Array.isArray(data) ? data : []);
// //     } catch (err: any) {
// //       console.log("[outcome_GET]", err);
// //       setErrMsg(err?.message ?? "Something went wrong");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     getCollections();
// //   }, []);

// //   // ✅ Summary 계산 (total, month, today, count)
// //   const summary = useMemo(() => {
// //     const total = collections.reduce((s, r) => s + (Number(r.amount) || 0), 0);
// //     const count = collections.length;

// //     const now = new Date();
// //     const yyyy = now.getFullYear();
// //     const mm = now.getMonth();
// //     const todayStr = now.toISOString().slice(0, 10);

// //     let todayTotal = 0;
// //     let monthTotal = 0;

// //     for (const r of collections) {
// //       const key = safeDateKey(r.date);
// //       if (!key) continue;
// //       const d = new Date(key);

// //       if (key === todayStr) todayTotal += Number(r.amount) || 0;
// //       if (d.getFullYear() === yyyy && d.getMonth() === mm) monthTotal += Number(r.amount) || 0;
// //     }

// //     return { total, monthTotal, todayTotal, count };
// //   }, [collections]);

// //   // ✅ last 14 days trend data for ChartBox
// //   const outcomeTrend = useMemo(() => {
// //     const days = 14;
// //     const now = new Date();
// //     const map = new Map<string, number>();

// //     for (const r of collections) {
// //       const key = safeDateKey(r.date);
// //       if (!key) continue;
// //       map.set(key, (map.get(key) || 0) + (Number(r.amount) || 0));
// //     }

// //     const arr = [];
// //     for (let i = days - 1; i >= 0; i--) {
// //       const d = new Date(now);
// //       d.setDate(now.getDate() - i);
// //       const key = d.toISOString().slice(0, 10);
// //       const val = map.get(key) || 0;

// //       // ChartBox expects name + dataKey value
// //       arr.push({
// //         name: d.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }),
// //         outcome: Math.round(val),
// //       });
// //     }
// //     return arr;
// //   }, [collections]);

// //   // ✅ trend percentage (compare last 7 vs previous 7)
// //   const trendPct = useMemo(() => {
// //     if (outcomeTrend.length < 14) return 0;

// //     const last7 = outcomeTrend.slice(7).reduce((s: number, d: any) => s + (Number(d.outcome) || 0), 0);
// //     const prev7 = outcomeTrend.slice(0, 7).reduce((s: number, d: any) => s + (Number(d.outcome) || 0), 0);

// //     if (prev7 === 0) return last7 === 0 ? 0 : 100;
// //     return Math.round(((last7 - prev7) / prev7) * 100);
// //   }, [outcomeTrend]);

// //   return (
// //     <div className="space-y-4">
// //       <BreadCrumbItem />

// //       {/* ✅ Header (Chart style) */}
// //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// //         {/* glow blobs (red-ish because outcome) */}
// //         <div
// //           className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-30"
// //           style={{ background: "hsl(0 84.2% 60.2%)" }}
// //         />
// //         <div
// //           className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full blur-3xl opacity-15"
// //           style={{ background: "hsl(0 84.2% 60.2%)" }}
// //         />

// //         <CardHeader className="pb-3">
// //           <div className="flex items-start justify-between gap-3">
// //             <div className="min-w-0">
// //               <CardTitle className="text-base font-semibold tracking-wide">Outcome</CardTitle>
// //               <CardDescription className="mt-1 text-xs">
// //                 Expense list, filters, and trends (Chart style).
// //               </CardDescription>
// //             </div>

// //             <div className="flex items-center gap-2">
// //               <Badge variant="secondary" className="gap-1 rounded-full text-red-600 dark:text-red-400">
// //                 <TrendingDown className="h-3.5 w-3.5" />
// //                 Expense
// //               </Badge>

// //               <Button variant="outline" onClick={getCollections} disabled={loading}>
// //                 <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
// //                 Refresh
// //               </Button>
// //             </div>
// //           </div>
// //         </CardHeader>
// //       </Card>

// //       {/* ✅ Top widgets (ChartBox style) */}
// //       <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
// //         {loading ? (
// //           Array.from({ length: 4 }).map((_, i) => (
// //             <Card key={i} className="h-[120px] overflow-hidden border-border/60 bg-gradient-to-b from-background to-muted/20">
// //               <CardHeader className="pb-2">
// //                 <Skeleton className="h-4 w-24" />
// //               </CardHeader>
// //               <CardContent>
// //                 <Skeleton className="h-7 w-32" />
// //                 <Skeleton className="mt-2 h-3 w-20" />
// //               </CardContent>
// //             </Card>
// //           ))
// //         ) : (
// //           <>
// //             <ChartBox
// //               props={{
// //                 title: "Total Outcome",
// //                 number: yen(summary.total),
// //                 dataKey: "outcome",
// //                 percentage: trendPct,
// //                 chartData: outcomeTrend,
// //               }}
// //             />
// //             <ChartBox
// //               props={{
// //                 title: "This Month",
// //                 number: yen(summary.monthTotal),
// //                 dataKey: "outcome",
// //                 percentage: trendPct,
// //                 chartData: outcomeTrend,
// //               }}
// //             />
// //             <ChartBox
// //               props={{
// //                 title: "Today",
// //                 number: yen(summary.todayTotal),
// //                 dataKey: "outcome",
// //                 percentage: trendPct,
// //                 chartData: outcomeTrend,
// //               }}
// //             />
// //             <ChartBox
// //               props={{
// //                 title: "Records",
// //                 number: summary.count.toLocaleString(),
// //                 dataKey: "outcome",
// //                 percentage: 0,
// //                 chartData: outcomeTrend.map((d: any) => ({ name: d.name, outcome: 1 })),
// //               }}
// //             />
// //           </>
// //         )}
// //       </div>

// //       {/* ✅ Add form */}
// //       <Card className="border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// //         <CardHeader className="pb-2">
// //           <CardTitle className="text-sm font-semibold tracking-wide">Add Outcome</CardTitle>
// //           <CardDescription className="text-xs">Create a new expense record.</CardDescription>
// //         </CardHeader>
// //         <CardContent>
// //           <OutAddForm />
// //         </CardContent>
// //       </Card>

// //       {/* ✅ Error */}
// //       {errMsg && (
// //         <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
// //           {errMsg}
// //         </div>
// //       )}

// //       {/* ✅ Table in Chart style card */}
// //       <Card className="border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// //         <CardHeader className="pb-2">
// //           <CardTitle className="text-sm font-semibold tracking-wide">Outcome Table</CardTitle>
// //           <CardDescription className="text-xs">
// //             Search by shop (you can extend to category/payment later).
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent>
// //           {loading ? (
// //             <div className="space-y-2">
// //               <Skeleton className="h-10 w-full" />
// //               <Skeleton className="h-64 w-full" />
// //             </div>
// //           ) : (
// //             <DataTable columns={columns} data={collections} searchKey="shop" />
// //           )}
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // }

// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { BreadCrumbItem } from "@/components/bread-crumb-item";
// import { DataTable } from "@/lib/MongoData/DataTable";
// import { columns } from "@/lib/MongoData/OutcomeColunm";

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
// import { RefreshCw, TrendingDown, Plus } from "lucide-react";

// // shadcn dialog
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import { OutAddForm } from "@/components/Form/OutAddForm";



// type OutcomeRow = {
//   _id?: string;
//   amount?: number;
//   shop?: string;
//   category?: string;
//   payment?: string;
//   date?: string; // ISO
//   note?: string;
// };

// const yen = (n: number) =>
//   `¥ ${new Intl.NumberFormat("ja-JP").format(Math.round(n || 0))}`;

// function safeDateKey(iso?: string) {
//   if (!iso) return null;
//   const d = new Date(iso);
//   if (isNaN(d.getTime())) return null;
//   return d.toISOString().slice(0, 10); // YYYY-MM-DD
// }

// export default function Page() {
//   const [collections, setCollections] = useState<OutcomeRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [errMsg, setErrMsg] = useState<string | null>(null);

//   // ✅ dialog open state (controlled)
//   const [openAdd, setOpenAdd] = useState(false);

//   const getCollections = async () => {
//     setLoading(true);
//     setErrMsg(null);
//     try {
//       const res = await fetch("/api/outcome", { method: "GET" });
//       if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
//       const data = await res.json();
//       setCollections(Array.isArray(data) ? data : []);
//     } catch (err) {
//       console.log("[collections_GET]", err);
//       setErrMsg(err?.message ?? "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getCollections();
//   }, []);

//   // ✅ Summary (optional but nice)
//   const summary = useMemo(() => {
//     const total = collections.reduce((s, r) => s + (Number(r.amount) || 0), 0);

//     const now = new Date();
//     const yyyy = now.getFullYear();
//     const mm = now.getMonth();
//     const todayStr = now.toISOString().slice(0, 10);

//     let todayTotal = 0;
//     let monthTotal = 0;

//     for (const r of collections) {
//       const key = safeDateKey(r.date);
//       if (!key) continue;
//       const d = new Date(key);

//       if (key === todayStr) todayTotal += Number(r.amount) || 0;
//       if (d.getFullYear() === yyyy && d.getMonth() === mm)
//         monthTotal += Number(r.amount) || 0;
//     }

//     return { total, monthTotal, todayTotal, count: collections.length };
//   }, [collections]);

//   return (
//     <div className="space-y-4">
//       <BreadCrumbItem />

//       {/* ✅ Top header card (Chart style) */}
//       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//         {/* glow */}
//         <div
//           className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-30"
//           style={{ background: "hsl(0 84.2% 60.2%)" }}
//         />
//         <div
//           className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full blur-3xl opacity-15"
//           style={{ background: "hsl(0 84.2% 60.2%)" }}
//         />

//         <CardHeader className="pb-3">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <CardTitle className="text-base font-semibold tracking-wide">
//                 Outcome
//               </CardTitle>
//               <CardDescription className="mt-1 text-xs">
//                 Add outcome via a single button (dialog). Save success → close +
//                 refresh.
//               </CardDescription>

//               {/* ✅ quick summary */}
//               {!loading && (
//                 <div className="mt-3 flex flex-wrap gap-2 text-xs">
//                   <Badge variant="secondary" className="rounded-full">
//                     Total:{" "}
//                     <span className="ml-1 font-semibold">
//                       {yen(summary.total)}
//                     </span>
//                   </Badge>
//                   <Badge variant="secondary" className="rounded-full">
//                     Month:{" "}
//                     <span className="ml-1 font-semibold">
//                       {yen(summary.monthTotal)}
//                     </span>
//                   </Badge>
//                   <Badge variant="secondary" className="rounded-full">
//                     Today:{" "}
//                     <span className="ml-1 font-semibold">
//                       {yen(summary.todayTotal)}
//                     </span>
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
//                 className="gap-1 rounded-full text-red-600 dark:text-red-400"
//               >
//                 <TrendingDown className="h-3.5 w-3.5" />
//                 Expense
//               </Badge>

//               {/* ✅ Add (single place) */}
//               <Dialog open={openAdd} onOpenChange={setOpenAdd}>
//                 <DialogTrigger asChild>
//                   <OutAddForm />
//                 </DialogTrigger>

//                 <DialogContent className="max-w-xl">
//                   <DialogHeader>
//                     <DialogTitle>Add Outcome</DialogTitle>
//                     <DialogDescription className="text-xs">
//                       Fill and save. It will close automatically.
//                     </DialogDescription>
//                   </DialogHeader>
//                 </DialogContent>
//               </Dialog>

//               <Button
//                 variant="outline"
//                 onClick={getCollections}
//                 disabled={loading}
//               >
//                 <RefreshCw
//                   className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
//                 />
//                 Refresh
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//       </Card>

//       {/* ✅ Error */}
//       {errMsg && (
//         <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
//           {errMsg}
//         </div>
//       )}

//       {/* ✅ Table card */}
//       <Card className="border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//         <CardHeader className="pb-2">
//           <CardTitle className="text-sm font-semibold tracking-wide">
//             Outcome Table
//           </CardTitle>
//           <CardDescription className="text-xs">Search by shop</CardDescription>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="space-y-2">
//               <Skeleton className="h-10 w-full" />
//               <Skeleton className="h-64 w-full" />
//             </div>
//           ) : (
//             <DataTable columns={columns} data={collections} searchKey="shop" />
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }




"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BreadCrumbItem } from "@/components/bread-crumb-item";
import { DataTable } from "@/lib/MongoData/DataTable";
import { columns } from "@/lib/MongoData/OutcomeColunm";
import { OutAddForm } from "@/components/Form/OutAddForm";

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
import { RefreshCw, TrendingDown } from "lucide-react";

type OutcomeRow = {
  _id?: string;
  amount?: number;
  shop?: string;
  bank?: string;
  date?: string; // ISO
  notice?: string;
  createdAt?: string;
};

const yen = (n: number) =>
  `¥ ${new Intl.NumberFormat("ja-JP").format(Math.round(n || 0))}`;

function safeDateKey(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

export default function OutcomePage() {
  const [collections, setCollections] = useState<OutcomeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const getCollections = async () => {
    setLoading(true);
    setErrMsg(null);
    try {
      const res = await fetch("/api/outcome", { method: "GET" });
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const data = await res.json();
      setCollections(Array.isArray(data) ? data : []);
    } catch (err: any) {
      console.log("[collections_GET]", err);
      setErrMsg(err?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCollections();
  }, []);

  // ✅ Summary
  const summary = useMemo(() => {
    const total = collections.reduce((s, r) => s + (Number(r.amount) || 0), 0);

    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = now.getMonth();
    const todayStr = now.toISOString().slice(0, 10);

    let todayTotal = 0;
    let monthTotal = 0;

    for (const r of collections) {
      const key = safeDateKey(r.date);
      if (!key) continue;
      const d = new Date(key);

      if (key === todayStr) todayTotal += Number(r.amount) || 0;
      if (d.getFullYear() === yyyy && d.getMonth() === mm) {
        monthTotal += Number(r.amount) || 0;
      }
    }

    return { total, monthTotal, todayTotal, count: collections.length };
  }, [collections]);

  return (
    <div className="space-y-4">
      <BreadCrumbItem />

      {/* ✅ Header (Chart style) */}
      <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
        {/* glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-rose-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-500/15 blur-3xl" />

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-base font-semibold tracking-wide">
                Outcome
              </CardTitle>
              <CardDescription className="mt-1 text-xs">
                Expense list, totals, and searchable table.
              </CardDescription>

              {!loading && (
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <Badge variant="secondary" className="rounded-full">
                    Total:{" "}
                    <span className="ml-1 font-semibold">
                      {yen(summary.total)}
                    </span>
                  </Badge>
                  <Badge variant="secondary" className="rounded-full">
                    Month:{" "}
                    <span className="ml-1 font-semibold">
                      {yen(summary.monthTotal)}
                    </span>
                  </Badge>
                  <Badge variant="secondary" className="rounded-full">
                    Today:{" "}
                    <span className="ml-1 font-semibold">
                      {yen(summary.todayTotal)}
                    </span>
                  </Badge>
                  <Badge variant="secondary" className="rounded-full">
                    Records:{" "}
                    <span className="ml-1 font-semibold">{summary.count}</span>
                  </Badge>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="gap-1 rounded-full text-rose-600 dark:text-rose-400"
              >
                <TrendingDown className="h-3.5 w-3.5" />
                Expense
              </Badge>

              {/* ✅ ONLY ONE PLACE ADD BUTTON (OutAddForm dialog original) */}
              <OutAddForm />

              <Button
                variant="outline"
                onClick={getCollections}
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

      {/* ✅ Table card */}
      <Card className="border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold tracking-wide">
            Outcome Table
          </CardTitle>
          <CardDescription className="text-xs">Search by shop</CardDescription>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : (
            <DataTable columns={columns} data={collections} searchKey="shop" theme="outcome" />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
