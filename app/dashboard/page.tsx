// // // import EventCalendar from "@/components/Daily/EventCalander.tsx/EventCalendar";
// // import DailyNoteAlarmClient from "@/components/Daily/DailyNoteAlarmClient"; // ✅ add
// // import UserCard from "@/components/dashboard/UserCard";

// // import { auth } from "@/lib/auth";
// // import { fetchIncomesTotal, fetchOutcomes } from "@/lib/MongoData/data";
// // import { totalOutcometest } from "@/lib/DataActions";
// // import { headers } from "next/headers";
// // import { redirect } from "next/navigation";
// // import React from "react";
// // import ChartAreaClient from "@/components/chart/ChartareaClient";
// // import EventCalendar from "@/components/Daily/EventCalander.tsx/EventCalendar";

// // type Role = "ADMIN" | "CASHIER" | "USER";

// // const page = async () => {
// //   const h = await headers();
// //   const session = await auth.api.getSession({
// //     headers: Object.fromEntries(h.entries()),
// //   });

// //   const role = (session?.user as any)?.role as Role | undefined;
// //   if (role !== "ADMIN") redirect("/sign-in");

// //   const totalRaw = await fetchIncomesTotal();
// //   const total = Number(totalRaw) || 0;

// //   const result = await fetchOutcomes();
// //   await totalOutcometest();
// //   const totalout = result?.totalout;

// //   const outcomeSum =
// //     totalout?.reduce((tot: number, item: { amount: number }) => tot + Number(item.amount || 0), 0) ?? 0;

// //   const calcSubtotal = total - outcomeSum;

// //   return (
// //     <div className="p-4 gap-4 flex flex-col md:flex-row">
// //       <div className="w-full lg:w-2/3 flex flex-col gap-8">
// //         <div className="flex gap-4 justify-between flex-wrap">
// //           <UserCard type="Income" data={total} />
// //           <UserCard type="Outcome" data={outcomeSum} />
// //           <UserCard type="save" data={calcSubtotal} />
// //           <UserCard type="support" data={1000} />
// //         </div>

// //         <div className="px-4 lg:px-6">
// //           <ChartAreaClient />
// //         </div>
// //       </div>

// //       <div className="w-full lg:w-1/3 flex flex-col gap-4">
// //         {/* ✅ Alarm bar */}
// //         <DailyNoteAlarmClient />

// //         {/* ✅ Calendar */}
// //         <EventCalendar/>
// //       </div>
// //     </div>
// //   );
// // };

// // export default page;



// import React from "react";
// import EventCalendar from "@/components/Daily/EventCalander.tsx/EventCalendar";
// import DailyNoteAlarmClient from "@/components/Daily/DailyNoteAlarmClient";
// import UserCard from "@/components/dashboard/UserCard";

// import { auth } from "@/lib/auth";
// import { fetchIncomesTotal, fetchOutcomes } from "@/lib/MongoData/data";
// import { totalOutcometest } from "@/lib/DataActions";
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";
// import ChartAreaClient from "@/components/chart/ChartareaClient";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// type Role = "ADMIN" | "CASHIER" | "USER";

// export default async function Page() {
//   const h = await headers();
//   const session = await auth.api.getSession({
//     headers: Object.fromEntries(h.entries()),
//   });

//   const role = (session?.user as any)?.role as Role | undefined;
//   if (role !== "ADMIN") redirect("/sign-in");

//   const totalRaw = await fetchIncomesTotal();
//   const total = Number(totalRaw) || 0;

//   const result = await fetchOutcomes();
//   await totalOutcometest(); // မလိုရင် ဖျက်လို့ရ
//   const totalout = result?.totalout;

//   const outcomeSum =
//     totalout?.reduce(
//       (tot: number, item: { amount: number }) => tot + Number(item.amount || 0),
//       0
//     ) ?? 0;

//   const calcSubtotal = total - outcomeSum;

//   return (
//     <div className="p-4 lg:p-6">
//       {/* ✅ 2-column dashboard grid */}
//       <div className="grid gap-4 lg:gap-6 lg:grid-cols-[1fr_380px]">
//         {/* LEFT */}
//         <div className="space-y-4 lg:space-y-6">
//           {/* ✅ Top cards */}
//           <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
//             <UserCard type="Income" data={total} />
//             <UserCard type="Outcome" data={outcomeSum} />
//             <UserCard type="save" data={calcSubtotal} />
//             <UserCard type="support" data={1000} />
//           </div>

//           {/* ✅ Chart in card */}
//           <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//             <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
//             <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

//             <CardHeader className="pb-2">
//               <CardTitle className="text-sm font-semibold tracking-wide">
//                 Analytics
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="px-3 pb-4 sm:px-4 lg:px-6">
//               <ChartAreaClient />
//             </CardContent>
//           </Card>
//         </div>

//         {/* RIGHT SIDEBAR */}
//         <div className="space-y-4 lg:space-y-6">
//           {/* ✅ Alarm bar (already card style inside) */}
//           <DailyNoteAlarmClient />

//           {/* ✅ Calendar in matching card */}
//           <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//             <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

//             <CardHeader className="pb-2">
//               <CardTitle className="text-sm font-semibold tracking-wide">
//                 Daily Notes Calendar
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="p-3 sm:p-4">
//               {/* EventCalendar က ကိုယ်တိုင် border/padding ပါနေတယ်ဆို
//                   အောက်က wrapper ကို className="p-0" လုပ်ပြီး EventCalendar ထဲက padding ဖျက်လို့ရ */}
//               <EventCalendar />
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }



import React from "react";
import EventCalendar from "@/components/Daily/EventCalander.tsx/EventCalendar";
import DailyNoteAlarmClient from "@/components/Daily/DailyNoteAlarmClient";
import UserCard from "@/components/dashboard/UserCard";

import { auth } from "@/lib/auth";
import { fetchIncomesTotal, fetchOutcomes } from "@/lib/MongoData/data";
import { totalOutcometest } from "@/lib/DataActions";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ChartAreaClient from "@/components/chart/ChartareaClient";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Role = "ADMIN" | "CASHIER" | "USER";

export default async function Page() {
  const h = await headers();
  const session = await auth.api.getSession({
    headers: Object.fromEntries(h.entries()),
  });

  const role = (session?.user as any)?.role as Role | undefined;
  if (role !== "ADMIN") redirect("/sign-in");

  const totalRaw = await fetchIncomesTotal();
  const total = Number(totalRaw) || 0;

  const result = await fetchOutcomes();
  await totalOutcometest(); // မလိုရင် ဖျက်လို့ရ
  const totalout = result?.totalout;

  const outcomeSum =
    totalout?.reduce(
      (tot: number, item: { amount: number }) => tot + Number(item.amount || 0),
      0
    ) ?? 0;

  const profit = total - outcomeSum;

  return (
    <div className="p-4 lg:p-6">
      {/* ✅ Dashboard container */}
      <div className="space-y-4 lg:space-y-6">
        {/* ✅ Header strip (match daily-note vibe) */}
        <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
          <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

          <CardContent className="p-4 sm:p-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-sm font-semibold tracking-wide">
                Dashboard
              </div>
              <div className="text-xs text-muted-foreground">
                Income • Outcome • Profit • Calendar
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="rounded-full">
                ADMIN
              </Badge>
              <Badge variant="outline" className="rounded-full">
                {session?.user?.email ?? "—"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* ✅ 2-column layout */}
        <div className="grid gap-4 lg:gap-6 lg:grid-cols-[1fr_380px]">
          {/* LEFT */}
          <div className="space-y-4 lg:space-y-6">
            {/* ✅ Stat cards (consistent grid) */}
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <UserCard type="Income" data={total} />
              <UserCard type="Outcome" data={outcomeSum} />
              <UserCard type="save" data={profit} />
              <UserCard type="support" data={1000} />
            </div>

            {/* ✅ Chart card */}
            <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
              <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold tracking-wide">
                  Analytics
                </CardTitle>
              </CardHeader>

              {/* ✅ padding unify with daily-note editor */}
              <CardContent className="px-3 pb-4 sm:px-4 lg:px-6">
                <ChartAreaClient />
              </CardContent>
            </Card>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-4 lg:space-y-6 lg:sticky lg:top-6 h-fit">
            {/* Alarm */}
            <DailyNoteAlarmClient />

            {/* Calendar card */}
            <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
              <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold tracking-wide">
                  Calendar
                </CardTitle>
              </CardHeader>

              <CardContent className="p-3 sm:p-4">
                <EventCalendar />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
