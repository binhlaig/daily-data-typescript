

// "use client";

// import dynamic from "next/dynamic";

// const CountUp = dynamic(() => import("react-countup"), { ssr: false });

// export default function InCount({ data }: { data: number | string }) {
//   return (
//     <span suppressHydrationWarning>
//       <CountUp duration={5.15} end={Number(data)} prefix="¥ " />
//     </span>
//   );
// }
"use client";

import dynamic from "next/dynamic";

const CountUp = dynamic(() => import("react-countup").then((m) => m.default), {
  ssr: false,
});

export default function InCount({ data }: { data: number | string }) {
  const n = typeof data === "string" ? Number(data.replace(/,/g, "")) : Number(data);
  const safe = Number.isFinite(n) ? n : 0;

  return <CountUp duration={5.15} end={safe} prefix="¥ " />;
}
