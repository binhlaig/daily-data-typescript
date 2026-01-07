"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from "recharts";

type MoneyRow = {
  _id?: string;
  amount: number;
  date?: string;       // "2025-12-31" လိုမျိုး ဖြစ်နိုင်
  createdAt?: string;  // Mongo default timestamps
};

type DailyPoint = {
  day: string;   // "2025-12-31"
  income: number;
  outcome: number;
  profit: number;
};

function toDayKey(row: MoneyRow) {
  // ✅ preference: row.date > createdAt
  const raw = row.date ?? row.createdAt;
  if (!raw) return null;

  // raw က "2025-12-31" or ISO string ဖြစ်နိုင်
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;

  // day key: YYYY-MM-DD
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function sumByDay(incomes: MoneyRow[], outcomes: MoneyRow[]): DailyPoint[] {
  const map = new Map<string, { income: number; outcome: number }>();

  for (const r of incomes) {
    const key = toDayKey(r);
    if (!key) continue;
    const cur = map.get(key) ?? { income: 0, outcome: 0 };
    cur.income += Number(r.amount ?? 0);
    map.set(key, cur);
  }

  for (const r of outcomes) {
    const key = toDayKey(r);
    if (!key) continue;
    const cur = map.get(key) ?? { income: 0, outcome: 0 };
    cur.outcome += Number(r.amount ?? 0);
    map.set(key, cur);
  }

  // sort by day asc
  const points: DailyPoint[] = Array.from(map.entries())
    .map(([day, v]) => ({
      day,
      income: v.income,
      outcome: v.outcome,
      profit: v.income - v.outcome,
    }))
    .sort((a, b) => a.day.localeCompare(b.day));

  return points;
}

export default function DailyChartPage() {
  const [loading, setLoading] = useState(false);
  const [incomes, setIncomes] = useState<MoneyRow[]>([]);
  const [outcomes, setOutcomes] = useState<MoneyRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      // ✅ သင့် route name အတိုင်းပြောင်းပါ
      const [inRes, outRes] = await Promise.all([
        fetch("/api/income", { cache: "no-store" }),
        fetch("/api/outcome", { cache: "no-store" }),
      ]);

      if (!inRes.ok) throw new Error("Income API error");
      if (!outRes.ok) throw new Error("Outcome API error");

      const inJson = await inRes.json();
      const outJson = await outRes.json();

      setIncomes(Array.isArray(inJson) ? inJson : []);
      setOutcomes(Array.isArray(outJson) ? outJson : []);
    } catch (e: any) {
      setError(e?.message ?? "Fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const daily = useMemo(() => sumByDay(incomes, outcomes), [incomes, outcomes]);

  const summary = useMemo(() => {
    const totalIncome = daily.reduce((s, x) => s + x.income, 0);
    const totalOutcome = daily.reduce((s, x) => s + x.outcome, 0);
    const totalProfit = totalIncome - totalOutcome;

    const last7 = daily.slice(-7);
    const last7Income = last7.reduce((s, x) => s + x.income, 0);
    const last7Outcome = last7.reduce((s, x) => s + x.outcome, 0);

    return {
      totalIncome,
      totalOutcome,
      totalProfit,
      last7Income,
      last7Outcome,
      last7Profit: last7Income - last7Outcome,
    };
  }, [daily]);

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold">
            Daily Income / Outcome Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            နေ့အလိုက် Income / Outcome စုထားတဲ့ chart များ
          </p>
        </div>

        <Button
          variant="outline"
          onClick={fetchAll}
          disabled={loading}
          className="gap-2"
        >
          <RefreshCcw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {error && (
        <Card>
          <CardHeader>
            <CardTitle className="text-destructive">API Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Income</CardTitle>
            <CardDescription>စုစုပေါင်း ဝင်ငွေ</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {summary.totalIncome.toLocaleString()}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Outcome</CardTitle>
            <CardDescription>စုစုပေါင်း ထွက်ငွေ</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {summary.totalOutcome.toLocaleString()}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profit</CardTitle>
            <CardDescription>အမြတ် (Income - Outcome)</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {summary.totalProfit.toLocaleString()}
          </CardContent>
        </Card>
      </div>

      {/* Area Chart */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Daily Trend (Area)</CardTitle>
          <CardDescription>နေ့စဉ် Trend ကို Area chart နဲ့ပြ</CardDescription>
        </CardHeader>
        <CardContent className="h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={daily}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tickMargin={8} />
              <YAxis tickMargin={8} />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="income"
                name="Income"
                strokeWidth={2}
                fillOpacity={0.2}
              />
              <Area
                type="monotone"
                dataKey="outcome"
                name="Outcome"
                strokeWidth={2}
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Bar Chart */}
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Daily Comparison (Bar)</CardTitle>
          <CardDescription>နေ့အလိုက် Income/Outcome နှိုင်းယှဉ်</CardDescription>
        </CardHeader>
        <CardContent className="h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={daily}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tickMargin={8} />
              <YAxis tickMargin={8} />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" name="Income" />
              <Bar dataKey="outcome" name="Outcome" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
