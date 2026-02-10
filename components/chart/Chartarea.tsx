
"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const chartData = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-06", desktop: 301, mobile: 340 },
  { date: "2024-04-07", desktop: 245, mobile: 180 },
  { date: "2024-04-08", desktop: 409, mobile: 320 },
  { date: "2024-04-09", desktop: 59, mobile: 110 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-11", desktop: 327, mobile: 350 },
  { date: "2024-04-12", desktop: 292, mobile: 210 },
  { date: "2024-04-13", desktop: 342, mobile: 380 },
  { date: "2024-04-14", desktop: 137, mobile: 220 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-16", desktop: 138, mobile: 190 },
  { date: "2024-04-17", desktop: 446, mobile: 360 },
  { date: "2024-04-18", desktop: 364, mobile: 410 },
  { date: "2024-04-19", desktop: 243, mobile: 180 },
  { date: "2024-04-20", desktop: 89, mobile: 150 },
  { date: "2024-04-21", desktop: 137, mobile: 200 },
  { date: "2024-04-22", desktop: 224, mobile: 170 },
  { date: "2024-04-23", desktop: 138, mobile: 230 },
  { date: "2024-04-24", desktop: 387, mobile: 290 },
  { date: "2024-04-25", desktop: 215, mobile: 250 },
  { date: "2024-04-26", desktop: 75, mobile: 130 },
  { date: "2024-04-27", desktop: 383, mobile: 420 },
  { date: "2024-04-28", desktop: 122, mobile: 180 },
  { date: "2024-04-29", desktop: 315, mobile: 240 },
  { date: "2024-04-30", desktop: 454, mobile: 380 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(262 83% 58%)", // purple
  },
  mobile: {
    label: "Mobile",
    color: "hsl(221 83% 53%)", // blue
  },
} satisfies ChartConfig;

export function ChartAreaInteractive() {
  const [timeRange, setTimeRange] = React.useState<"90d" | "30d" | "7d">("30d");

  const filteredData = React.useMemo(() => {
    const referenceDate = new Date("2024-04-30");
    let days = 90;
    if (timeRange === "30d") days = 30;
    if (timeRange === "7d") days = 7;

    const start = new Date(referenceDate);
    start.setDate(start.getDate() - days);

    return chartData.filter((item) => new Date(item.date) >= start);
  }, [timeRange]);

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl",
        "bg-white border border-gray-200 shadow-sm",
        "dark:bg-gray-900 dark:border-gray-800 dark:shadow-black/30",
        "transition-all duration-300"
      )}
    >
      {/* ✅ match UserCard overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-transparent" />

      <CardHeader className="relative pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-gray-900 dark:text-gray-100">
              Total Visitors
            </CardTitle>
            <CardDescription className="text-gray-500 dark:text-gray-400">
              Last{" "}
              {timeRange === "7d"
                ? "7 days"
                : timeRange === "30d"
                ? "30 days"
                : "3 months"}
            </CardDescription>
          </div>

          {/* ✅ select badge style (same theme) */}
          <Select value={timeRange} onValueChange={(v) => setTimeRange(v as any)}>
            <SelectTrigger
              className={cn(
                "h-8 w-[140px] rounded-full",
                "bg-white border border-gray-200 text-gray-900",
                "dark:bg-gray-950 dark:border-gray-800 dark:text-gray-100"
              )}
              aria-label="Select time range"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent
              className={cn(
                "rounded-xl",
                "bg-white border border-gray-200",
                "dark:bg-gray-950 dark:border-gray-800"
              )}
            >
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="relative pt-3">
        <ChartContainer
          config={chartConfig}
          className="h-[280px] w-full"
          style={{
            // ✅ ensures chart colors never become black
            "--color-desktop": chartConfig.desktop.color,
            "--color-mobile": chartConfig.mobile.color,
          } as React.CSSProperties}
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-desktop)" stopOpacity={0.75} />
                <stop offset="95%" stopColor="var(--color-desktop)" stopOpacity={0.08} />
              </linearGradient>

              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-mobile)" stopOpacity={0.75} />
                <stop offset="95%" stopColor="var(--color-mobile)" stopOpacity={0.08} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="hsl(var(--border))"
              strokeOpacity={0.25}
            />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={28}
              interval="preserveStartEnd"
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  className={cn(
                    "rounded-xl",
                    "bg-white border border-gray-200",
                    "dark:bg-gray-950 dark:border-gray-800"
                  )}
                  labelFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  }
                />
              }
            />

            <Area
              dataKey="mobile"
              type="monotone"
              fill="url(#fillMobile)"
              stroke="var(--color-mobile)"
              strokeWidth={2}
              dot={false}
            />
            <Area
              dataKey="desktop"
              type="monotone"
              fill="url(#fillDesktop)"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
