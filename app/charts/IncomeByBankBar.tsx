"use client";

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

type AnyRow = Record<string, any>;

function toNumber(v: any) {
  const n = Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
}

// ✅ ALL bank name keys support
function getBankName(r: AnyRow) {
  return (
    r.bankName ??
    r.bank_name ??
    r.bank ??
    r.payment_method ??
    r.paymentMethod ??
    r.accountName ??
    r.account_name ??
    r.account ??
    r.method ??
    r.source ??
    r.from ??
    "Unknown"
  );
}

export default function IncomeByBankBar({
  incomes,
  title = "Income by Bank",
  valuePrefix = "¥ ",
}: {
  incomes: AnyRow[];
  title?: string;
  valuePrefix?: string;
}) {
  const data = useMemo(() => {
    const map = new Map<string, number>();

    for (const row of incomes ?? []) {
      const name = String(getBankName(row)).trim() || "Unknown";
      map.set(name, (map.get(name) ?? 0) + toNumber(row.amount));
    }

    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [incomes]);

  const total = useMemo(() => data.reduce((s, d) => s + d.value, 0), [data]);
  const max = useMemo(() => Math.max(1, ...data.map((d) => d.value)), [data]);

  const gid = useMemo(() => `grad-${Math.random().toString(16).slice(2)}`, []);

  return (
    <Card className="h-full overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm transition hover:shadow-md hover:border-border">
      {/* glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold tracking-wide">{title}</CardTitle>
        <CardDescription className="text-xs">
          Total: {valuePrefix}
          {total.toLocaleString()}
        </CardDescription>
      </CardHeader>

      <CardContent className="h-64 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.95} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.18} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="hsl(var(--muted-foreground) / 0.18)"
              strokeDasharray="3 3"
            />
            <XAxis dataKey="name" hide />
            <YAxis
              width={46}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            />

            <Tooltip
              cursor={{ fill: "hsl(var(--muted) / 0.35)" }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const p: any = payload[0];
                return (
                  <div className="rounded-xl border bg-background/95 px-3 py-2 shadow-lg backdrop-blur">
                    <div className="text-xs text-muted-foreground">Bank</div>
                    <div className="text-sm font-semibold">{p.payload.name}</div>
                    <div className="mt-1 text-xs text-muted-foreground">Income</div>
                    <div className="text-sm font-semibold">
                      {valuePrefix}
                      {Number(p.value ?? 0).toLocaleString()}
                    </div>
                  </div>
                );
              }}
            />

            <Bar
              dataKey="value"
              fill={`url(#${gid})`}
              radius={[10, 10, 10, 10]}
              stroke="hsl(var(--primary))"
              strokeWidth={1}
            >
              {data.map((d, i) => (
                <Cell key={i} opacity={d.value === max ? 1 : 0.9} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
