"use client";

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { ChartBoxConfig } from "./types";

type ColorPreset = { stroke: string; glow: string };

function pickPreset(key: string): ColorPreset {
  const k = (key ?? "").toLowerCase();

  if (k.includes("income") || k.includes("revenue") || k.includes("total"))
    return { stroke: "hsl(262.1 83.3% 57.8%)", glow: "hsl(262.1 83.3% 57.8%)" }; // violet
  if (k.includes("outcome") || k.includes("expense") || k.includes("cost"))
    return { stroke: "hsl(0 84.2% 60.2%)", glow: "hsl(0 84.2% 60.2%)" }; // red
  if (k.includes("profit"))
    return { stroke: "hsl(48 96% 53%)", glow: "hsl(48 96% 53%)" }; // amber
  if (k.includes("users") || k.includes("visit"))
    return { stroke: "hsl(142.1 76.2% 36.3%)", glow: "hsl(142.1 76.2% 36.3%)" }; // emerald

  return { stroke: "hsl(var(--primary))", glow: "hsl(var(--primary))" };
}

function toNumber(v: any) {
  const n = Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function CustomMiniTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="rounded-xl border bg-background/95 px-3 py-2 shadow-lg backdrop-blur">
      <div className="text-xs text-muted-foreground">{label ?? ""}</div>
      <div className="mt-1 flex items-center justify-between gap-4 text-sm">
        <span className="text-muted-foreground">{p?.name ?? "Value"}</span>
        <span className="font-semibold">
          {toNumber(p?.value).toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export default function ChartBox({ props }: { props: ChartBoxConfig }) {
  const isPositive = props.percentage >= 0;

  const preset = useMemo(() => pickPreset(props.dataKey ?? props.title), [
    props.dataKey,
    props.title,
  ]);

  const gid = useMemo(
    () =>
      `areaGrad-${(props.dataKey ?? "key").replace(
        /\s+/g,
        "-"
      )}-${Math.random().toString(16).slice(2)}`,
    [props.dataKey]
  );

  const max = useMemo(() => {
    const key = props.dataKey;
    if (!key) return 1; // ✅ guard: dataKey undefined

    const arr = (props.chartData ?? []).map((d: any) => toNumber(d?.[key]));
    return Math.max(1, ...arr);
  }, [props.chartData, props.dataKey]);

  return (
    <Card className="h-full overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm transition hover:shadow-md hover:border-border">
      {/* glow blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-35"
        style={{ background: preset.glow }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full blur-3xl opacity-20"
        style={{ background: preset.glow }}
      />

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-sm font-semibold tracking-wide">
              {props.title}
            </CardTitle>
            <CardDescription className="mt-1 text-xs">
              Mini trend for recent days
            </CardDescription>
          </div>

          <Badge
            variant="secondary"
            className={[
              "gap-1 rounded-full",
              isPositive
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400",
            ].join(" ")}
          >
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {isPositive ? "+" : ""}
            {props.percentage}%
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="text-2xl font-semibold">{props.number}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>

          {/* chart (unchanged: AreaChart + Area + dataKey) */}
          <div className="h-16 w-[58%]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={props.chartData}
                margin={{ top: 6, right: 0, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={preset.stroke}
                      stopOpacity={0.9}
                    />
                    <stop
                      offset="95%"
                      stopColor={preset.stroke}
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  vertical={false}
                  stroke="hsl(var(--muted-foreground) / 0.18)"
                />

                <XAxis dataKey="name" hide />
                <YAxis hide domain={[0, Math.ceil(max * 1.1)]} />

                <Tooltip cursor={false} content={<CustomMiniTooltip />} />

                <Area
                  type="monotone"
                  dataKey={props.dataKey ?? "value"}
                  stroke={preset.stroke}
                  fill={`url(#${gid})`}
                  strokeWidth={2}
                  fillOpacity={1}
                  dot={false}
                  activeDot={{ r: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
