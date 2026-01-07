// // "use client";

// // import React from "react";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import {
// //   ResponsiveContainer,
// //   PieChart,
// //   Pie,
// //   Tooltip,
// // } from "recharts";

// // export default function PieChartBox() {
// //   const data = [
// //     { name: "Food", value: 400 },
// //     { name: "Transport", value: 240 },
// //     { name: "Rent", value: 300 },
// //     { name: "Other", value: 180 },
// //   ];

// //   return (
// //     <Card className="h-full">
// //       <CardHeader className="pb-2">
// //         <CardTitle className="text-sm font-medium">Outcome Breakdown</CardTitle>
// //       </CardHeader>
// //       <CardContent className="h-64">
// //         <ResponsiveContainer width="100%" height="100%">
// //           <PieChart>
// //             <Tooltip />
// //             <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} />
// //           </PieChart>
// //         </ResponsiveContainer>
// //       </CardContent>
// //     </Card>
// //   );
// // }





// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { RefreshCcw } from "lucide-react";

// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer,
// } from "recharts";

// import {
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
//   ChartLegend,
//   ChartLegendContent,
// } from "@/components/ui/chart";

// type OutcomeRow = {
//   id?: number;
//   amount?: number | string;
//   date?: string;
//   createdAt?: string;

//   // shop fields (may differ)
//   shop?: string;
//   shop_name?: string;
//   shopName?: string;
//   supplier?: string;
//   vendor?: string;
// };

// type PiePoint = {
//   name: string;   // shop name
//   value: number;  // total outcome amount
// };

// function getShopName(r: OutcomeRow) {
//   // ✅ မင်း data ထဲက shop key ကို လိုသလို ထပ်တိုးနိုင်
//   return (
//     r.shop ??
//     r.shop_name ??
//     r.shopName ??
//     r.supplier ??
//     r.vendor ??
//     "Unknown"
//   );
// }

// function toNumber(v: any) {
//   const n = Number(v ?? 0);
//   return Number.isFinite(n) ? n : 0;
// }

// function sumOutcomeByShop(rows: OutcomeRow[]): PiePoint[] {
//   const map = new Map<string, number>();

//   for (const r of rows) {
//     const shop = String(getShopName(r)).trim() || "Unknown";
//     map.set(shop, (map.get(shop) ?? 0) + toNumber(r.amount));
//   }

//   // ✅ Pie chart လှအောင် amount များတဲ့ shop ကို အပေါ်တင် sort
//   return Array.from(map.entries())
//     .map(([name, value]) => ({ name, value }))
//     .sort((a, b) => b.value - a.value);
// }

// // ✅ shadcn chartConfig (CSS vars auto set by ChartContainer)
// const chartConfig = {
//   value: { label: "Outcome" },
// } as const;

// // ✅ pie slice colors (tailwind css vars recommended)
// const PIE_COLORS = [
//   "hsl(var(--chart-1))",
//   "hsl(var(--chart-2))",
//   "hsl(var(--chart-3))",
//   "hsl(var(--chart-4))",
//   "hsl(var(--chart-5))",
// ];

// export default function PieChartBox() {
//   const [loading, setLoading] = useState(false);
//   const [outcomes, setOutcomes] = useState<OutcomeRow[]>([]);

//   const fetchOutcome = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/outcome", { cache: "no-store" });
//       const json = await res.json();
//       setOutcomes(Array.isArray(json) ? json : []);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOutcome();
//   }, []);

//   const data = useMemo(() => sumOutcomeByShop(outcomes), [outcomes]);
//   const total = useMemo(() => data.reduce((s, d) => s + d.value, 0), [data]);

//   return (
//     <Card className="h-full">
//       <CardHeader className="flex flex-row items-center justify-between gap-3">
//         <CardTitle className="text-base font-semibold">
//           Outcome by Shop
//         </CardTitle>

//         <Button
//           variant="outline"
//           size="sm"
//           onClick={fetchOutcome}
//           disabled={loading}
//           className="gap-2"
//         >
//           <RefreshCcw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
//           Refresh
//         </Button>
//       </CardHeader>

//       <CardContent className="h-[320px]">
//         <ChartContainer config={chartConfig} className="h-full w-full">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <ChartTooltip
//                 content={
//                   <ChartTooltipContent
//                     indicator="dot"
//                     formatter={(value, name) => [
//                       `${Number(value).toLocaleString()}`,
//                       String(name),
//                     ]}
//                   />
//                 }
//               />

//               <Pie
//                 data={data}
//                 dataKey="value"
//                 nameKey="name"
//                 innerRadius={70}
//                 outerRadius={110}
//                 paddingAngle={2}
//                 strokeWidth={1}
//               >
//                 {data.map((_, i) => (
//                   <Cell
//                     key={`cell-${i}`}
//                     fill={PIE_COLORS[i % PIE_COLORS.length]}
//                   />
//                 ))}
//               </Pie>

//               {/* ✅ center label (total) */}
//               {/* Recharts label in center (simple) */}
//               {/* If you want fancy center text, I can upgrade it */}
//             </PieChart>
//           </ResponsiveContainer>

//           <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
//             <span>Total Outcome</span>
//             <span className="font-medium text-foreground">
//               {total.toLocaleString()}
//             </span>
//           </div>

//           {/* ✅ Legend list (optional but nice) */}
//           <div className="mt-3">
//             <ChartLegend content={<ChartLegendContent nameKey="name" />} />
//           </div>
//         </ChartContainer>
//       </CardContent>
//     </Card>
//   );
// }




"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

type OutcomeRow = {
  id?: number;
  amount?: number | string;
  date?: string;
  createdAt?: string;

  shop?: string;
  shop_name?: string;
  shopName?: string;
  supplier?: string;
  vendor?: string;
};

type PiePoint = { name: string; value: number };

function getShopName(r: OutcomeRow) {
  return (
    r.shop ??
    r.shop_name ??
    r.shopName ??
    r.supplier ??
    r.vendor ??
    "Unknown"
  );
}

function toNumber(v: any) {
  const n = Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function sumOutcomeByShop(rows: OutcomeRow[]): PiePoint[] {
  const map = new Map<string, number>();
  for (const r of rows) {
    const shop = String(getShopName(r)).trim() || "Unknown";
    map.set(shop, (map.get(shop) ?? 0) + toNumber(r.amount));
  }
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

// ✅ Pie slice colors (theme variables)
const PIE_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

// ✅ dark/light friendly tooltip style (recharts Tooltip content)
function CustomTooltip({
  active,
  payload,
  label,
}: any) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  const name = p?.name ?? label ?? "";
  const value = Number(p?.value ?? 0);

  return (
    <div className="rounded-xl border bg-background/95 px-3 py-2 shadow-lg backdrop-blur">
      <div className="text-xs text-muted-foreground">Shop</div>
      <div className="text-sm font-semibold">{name}</div>
      <div className="mt-1 text-xs text-muted-foreground">Outcome</div>
      <div className="text-sm font-semibold">{value.toLocaleString()}</div>
    </div>
  );
}

export default function PieChartBox() {
  const [loading, setLoading] = useState(false);
  const [outcomes, setOutcomes] = useState<OutcomeRow[]>([]);

  const fetchOutcome = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/outcome", { cache: "no-store" });
      const json = await res.json();
      setOutcomes(Array.isArray(json) ? json : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutcome();
  }, []);

  const data = useMemo(() => sumOutcomeByShop(outcomes), [outcomes]);
  const total = useMemo(() => data.reduce((s, d) => s + d.value, 0), [data]);

  return (
    <Card className="h-full overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm transition hover:shadow-md hover:border-border">
      {/* ✅ glow blobs (BarBox style) */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
        <div className="min-w-0">
          <CardTitle className="text-sm font-semibold tracking-wide">
            Outcome by Shop
          </CardTitle>
          <p className="mt-1 text-xs text-muted-foreground">
            Hover slice to see details
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={fetchOutcome}
          disabled={loading}
          className="gap-2"
        >
          <RefreshCcw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </CardHeader>

      <CardContent className="h-[320px] pt-2">
        <div className="h-full w-full">
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                wrapperStyle={{
                  fontSize: "12px",
                  color: "hsl(var(--muted-foreground))",
                }}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={68}
                outerRadius={108}
                paddingAngle={2}
                stroke="hsl(var(--background))"
                strokeWidth={2}
              >
                {data.map((_, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={PIE_COLORS[i % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* ✅ total row (BarBox style) */}
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Total Outcome</span>
            <span className="font-medium text-foreground">
              {total.toLocaleString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
