"use client";

import dynamic from "next/dynamic";

const ChartAreaInteractive = dynamic(
  () => import("@/components/chart/Chartarea").then((m) => m.ChartAreaInteractive),
  { ssr: false }
);

export default function ChartAreaClient() {
  return <ChartAreaInteractive />;
}
