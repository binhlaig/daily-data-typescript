// "use client";

// import React, { useMemo, useState } from "react";
// import { motion } from "motion/react";
// import { cn } from "@/lib/utils";

// export type Tab = {
//   title: string;
//   value: string;
//   content?: React.ReactNode;
// };

// export function Tabs({
//   tabs: propTabs,
//   containerClassName,
//   activeTabClassName,
//   tabClassName,
//   contentClassName,
// }: {
//   tabs: Tab[];
//   containerClassName?: string;
//   activeTabClassName?: string;
//   tabClassName?: string;
//   contentClassName?: string;
// }) {
//   const [active, setActive] = useState<Tab>(propTabs[0]);
//   const [tabs, setTabs] = useState<Tab[]>(propTabs);
//   const [hovering, setHovering] = useState(false);

//   const indexByValue = useMemo(() => {
//     const m = new Map<string, number>();
//     propTabs.forEach((t, i) => m.set(t.value, i));
//     return m;
//   }, [propTabs]);

//   const moveSelectedTabToTop = (idx: number) => {
//     const newTabs = [...propTabs];
//     const [selected] = newTabs.splice(idx, 1);
//     newTabs.unshift(selected);
//     setTabs(newTabs);
//     setActive(selected);
//   };

//   const activeIdx = indexByValue.get(active.value) ?? 0;

//   return (
//     <div className="w-full">
//       {/* Header */}
//       <div
//         className={cn(
//           "relative flex w-full max-w-full flex-row items-center justify-start overflow-auto sm:overflow-visible no-visible-scrollbar [perspective:1000px]",
//           containerClassName
//         )}
//       >
//         {propTabs.map((tab, idx) => {
//           const isActive = active.value === tab.value;

//           return (
//             <button
//               key={tab.value}
//               type="button"
//               onClick={() => moveSelectedTabToTop(idx)}
//               onMouseEnter={() => setHovering(true)}
//               onMouseLeave={() => setHovering(false)}
//               className={cn(
//                 "relative rounded-full px-4 py-2 text-sm",
//                 "border bg-background hover:bg-muted/60",
//                 tabClassName
//               )}
//               style={{ transformStyle: "preserve-3d" }}
//             >
//               {isActive && (
//                 <motion.div
//                   layoutId="clickedbutton"
//                   transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
//                   className={cn(
//                     "absolute inset-0 rounded-full bg-muted",
//                     activeTabClassName
//                   )}
//                 />
//               )}
//               <span className="relative block text-foreground">{tab.title}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Content wrapper: solid background + height so nothing behind shows */}
//       <div
//         className={cn(
//           "mt-4 w-full rounded-2xl border bg-background",
//           contentClassName
//         )}
//       >
//         <div className="relative w-full min-h-[calc(100vh-220px)]">
//           {tabs.map((tab, idx) => {
//             const isTop = idx === 0; // selected tab moved to top
//             const visibleOpacity = hovering
//               ? idx < 3
//                 ? 1 - idx * 0.12
//                 : 0
//               : isTop
//               ? 1
//               : 0;

//             return (
//               <motion.div
//                 key={tab.value}
//                 layoutId={tab.value}
//                 style={{
//                   scale: 1 - idx * 0.06,
//                   top: hovering ? idx * -28 : 0,
//                   zIndex: 50 - idx,
//                   opacity: visibleOpacity,
//                   // ✅ critical: allow typing always (NO pointerEvents none)
//                 }}
//                 animate={{
//                   y: isTop ? [0, 12, 0] : 0,
//                 }}
//                 className={cn(
//                   "absolute left-0 top-0 w-full",
//                   "rounded-2xl bg-background",
//                   "overflow-hidden",
//                   // ✅ only the top panel captures clicks when not hovering
//                   !hovering && !isTop ? "pointer-events-none" : "",
//                   // ✅ even on hover, only top panel should be editable
//                   hovering && !isTop ? "pointer-events-none" : "",
//                   "p-0"
//                 )}
//               >
//                 {/* Content inner padding here (so all tabs consistent) */}
//                 <div className="h-full w-full p-4">{tab.content}</div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }




// "use client";

// import React, { useMemo, useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import { cn } from "@/lib/utils";

// export type Tab = {
//   title: string;
//   value: string;
//   content?: React.ReactNode;
// };

// export function Tabs({
//   tabs,
//   containerClassName,
//   activeTabClassName,
//   tabClassName,
//   contentClassName,
// }: {
//   tabs: Tab[];
//   containerClassName?: string;
//   activeTabClassName?: string;
//   tabClassName?: string;
//   contentClassName?: string;
// }) {
//   const [activeValue, setActiveValue] = useState<string>(tabs[0]?.value ?? "");

//   const activeTab = useMemo(
//     () => tabs.find((t) => t.value === activeValue) ?? tabs[0],
//     [tabs, activeValue]
//   );

//   return (
//     <div className="w-full">
//       {/* Tabs header */}
//       <div
//         className={cn(
//           "relative flex w-full max-w-full flex-row items-center justify-start gap-2",
//           "overflow-auto sm:overflow-visible no-visible-scrollbar",
//           "[perspective:1000px]",
//           containerClassName
//         )}
//       >
//         {tabs.map((tab) => {
//           const isActive = tab.value === activeValue;
//           return (
//             <button
//               key={tab.value}
//               type="button"
//               onClick={() => setActiveValue(tab.value)}
//               className={cn(
//                 "relative rounded-full px-4 py-2 text-sm",
//                 "border bg-background hover:bg-muted/60",
//                 tabClassName
//               )}
//               style={{ transformStyle: "preserve-3d" }}
//             >
//               {isActive && (
//                 <motion.div
//                   layoutId="clickedbutton"
//                   transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
//                   className={cn(
//                     "absolute inset-0 rounded-full bg-muted",
//                     activeTabClassName
//                   )}
//                 />
//               )}
//               <span className="relative block text-foreground">{tab.title}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* ✅ Content: only ONE active panel (NO overlays => typing works) */}
//       <div
//         className={cn(
//           "mt-4 w-full rounded-2xl border bg-background",
//           contentClassName
//         )}
//       >
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={activeTab?.value}
//             initial={{ opacity: 0, y: 6 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.18 }}
//             className="w-full"
//           >
//             {activeTab?.content}
//           </motion.div>
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }


"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type Tab = {
  title: string;
  value: string; // ✅ must be string
  content?: React.ReactNode;
};

export function Tabs({
  tabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: {
  tabs: Tab[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}) {
  const [activeValue, setActiveValue] = useState<string>(tabs[0]?.value ?? "");

  const activeTab = useMemo(
    () => tabs.find((t) => t.value === activeValue) ?? tabs[0],
    [tabs, activeValue]
  );

  return (
    <div className="w-full">
      {/* Tabs header */}
      <div
        className={cn(
          "relative flex w-full max-w-full flex-row items-center justify-start gap-2",
          "overflow-auto sm:overflow-visible no-visible-scrollbar",
          "[perspective:1000px]",
          containerClassName
        )}
      >
        {tabs.map((tab, idx) => {
          const isActive = tab.value === activeValue;

          return (
            <button
              key={`${String(tab.value)}-${idx}`} // ✅ key ALWAYS string unique
              type="button"
              onClick={() => setActiveValue(tab.value)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm",
                "border bg-background hover:bg-muted/60",
                tabClassName
              )}
              style={{ transformStyle: "preserve-3d" }}
            >
              {isActive && (
                <motion.div
                  layoutId="clickedbutton"
                  transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                  className={cn(
                    "absolute inset-0 rounded-full bg-muted",
                    activeTabClassName
                  )}
                />
              )}
              <span className="relative block text-foreground">{tab.title}</span>
            </button>
          );
        })}
      </div>

      {/* Content: only ONE active panel => no overlay => typing OK */}
      <div
        className={cn(
          "mt-4 w-full rounded-2xl border bg-background",
          contentClassName
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab?.value ?? "active"} // ✅ string
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="w-full"
          >
            {activeTab?.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
