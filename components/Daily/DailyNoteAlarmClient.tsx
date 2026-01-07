"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";

type NoteItem = {
  _id: string;
  dateKey: string; // YYYY-MM-DD
  time?: string;   // HH:mm
  title?: string;
  content?: string;
  isPinned?: boolean;
};

const pad2 = (n: number) => String(n).padStart(2, "0");

// ✅ Local dateKey (avoid UTC bug)
function toLocalDateKey(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

// ✅ validate "HH:mm"
function isValidHHmm(t: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
}

// ✅ create a Date from dateKey + HH:mm in local time
function toLocalDateTime(dateKey: string, hhmm: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const [hh, mm] = hhmm.split(":").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0, 0);
}

export default function DailyNoteAlarmClient() {
  const todayKey = useMemo(() => toLocalDateKey(new Date()), []);

  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(false);

  // prevent duplicate toasts
  const firedRef = useRef<Set<string>>(new Set());

  // keep timeouts so we can clear on refresh
  const timeoutsRef = useRef<number[]>([]);

  const clearAllTimeouts = () => {
    for (const id of timeoutsRef.current) window.clearTimeout(id);
    timeoutsRef.current = [];
  };

  const scheduleForToday = async () => {
    if (!enabled) return;

    setLoading(true);
    try {
      // ✅ fetch today's notes
      const res = await fetch(`/api/daily-note-items?dateKey=${todayKey}`, { method: "GET" });
      const data = await res.json();
      const notes: NoteItem[] = Array.isArray(data) ? data : [];

      // clear old timers, re-schedule
      clearAllTimeouts();

      const now = new Date();

      for (const n of notes) {
        const t = (n.time || "").trim();
        if (!t || !isValidHHmm(t)) continue;

        const target = toLocalDateTime(todayKey, t);
        const diff = target.getTime() - now.getTime();

        // only schedule future within 24h
        if (diff <= 0) continue;

        // avoid duplicates (if already fired)
        const key = `${n._id}-${todayKey}-${t}`;
        if (firedRef.current.has(key)) continue;

        const timeoutId = window.setTimeout(() => {
          // mark fired
          firedRef.current.add(key);

          const title = (n.title || "").trim() || "Daily Note";
          const preview =
            (n.content || "").trim().slice(0, 80) + ((n.content || "").trim().length > 80 ? "..." : "");

          toast(
            <div>
              <div className="font-semibold">
                ⏰ {t} • {title}
              </div>
              {preview ? <div className="text-sm opacity-80 mt-1">{preview}</div> : null}
            </div>,
            {
              duration: 8000,
            }
          );
        }, diff);

        timeoutsRef.current.push(timeoutId);
      }
    } catch (e) {
      // silent
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scheduleForToday();

    // ✅ every 60s: re-fetch and re-schedule (new notes added -> alarm works)
    const intervalId = window.setInterval(() => {
      scheduleForToday();
    }, 60_000);

    return () => {
      window.clearInterval(intervalId);
      clearAllTimeouts();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return (
    <div className="rounded-xl border border-border/60 bg-background/40 backdrop-blur px-3 py-2 text-xs flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="font-medium">🔔 Note Alarm</span>
        <span className="text-muted-foreground">
          {todayKey} (today)
        </span>
        {loading ? <span className="text-muted-foreground">• syncing...</span> : null}
      </div>

      <div className="flex items-center gap-2">
        <button
          className="rounded-full border px-3 py-1 hover:bg-muted/30"
          onClick={() => {
            firedRef.current.clear(); // allow re-fire if you want
            scheduleForToday();
          }}
          title="Refresh alarms"
        >
          Refresh
        </button>

        <button
          className={`rounded-full border px-3 py-1 hover:bg-muted/30 ${enabled ? "" : "opacity-60"}`}
          onClick={() => setEnabled((v) => !v)}
          title="Enable/Disable"
        >
          {enabled ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
}



// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import toast from "react-hot-toast";
// import { Bell, RefreshCw, ToggleLeft, ToggleRight } from "lucide-react";

// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";

// type NoteItem = {
//   _id: string;
//   dateKey: string; // YYYY-MM-DD
//   time?: string; // HH:mm
//   title?: string;
//   content?: string;
//   isPinned?: boolean;
// };

// const pad2 = (n: number) => String(n).padStart(2, "0");

// // ✅ Local dateKey (avoid UTC bug)
// function toLocalDateKey(d: Date) {
//   return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
// }

// // ✅ validate "HH:mm"
// function isValidHHmm(t: string) {
//   return /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
// }

// // ✅ create a Date from dateKey + HH:mm in local time
// function toLocalDateTime(dateKey: string, hhmm: string) {
//   const [y, m, d] = dateKey.split("-").map(Number);
//   const [hh, mm] = hhmm.split(":").map(Number);
//   return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0, 0);
// }

// function shortPreview(s?: string) {
//   const v = (s || "").trim();
//   if (!v) return "";
//   return v.length > 80 ? v.slice(0, 80) + "..." : v;
// }

// export default function DailyNoteAlarmClient() {
//   const todayKey = useMemo(() => toLocalDateKey(new Date()), []);

//   const [enabled, setEnabled] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [scheduledCount, setScheduledCount] = useState(0);

//   // prevent duplicate toasts
//   const firedRef = useRef<Set<string>>(new Set());

//   // keep timeouts so we can clear on refresh
//   const timeoutsRef = useRef<number[]>([]);

//   const clearAllTimeouts = () => {
//     for (const id of timeoutsRef.current) window.clearTimeout(id);
//     timeoutsRef.current = [];
//   };

//   const scheduleForToday = async () => {
//     if (!enabled) return;

//     setLoading(true);
//     try {
//       const res = await fetch(`/api/daily-note-items?dateKey=${todayKey}`, { method: "GET" });
//       const data = await res.json();
//       const notes: NoteItem[] = Array.isArray(data) ? data : [];

//       clearAllTimeouts();

//       const now = new Date();
//       let count = 0;

//       for (const n of notes) {
//         const t = (n.time || "").trim();
//         if (!t || !isValidHHmm(t)) continue;

//         const target = toLocalDateTime(todayKey, t);
//         const diff = target.getTime() - now.getTime();
//         if (diff <= 0) continue;

//         const key = `${n._id}-${todayKey}-${t}`;
//         if (firedRef.current.has(key)) continue;

//         const timeoutId = window.setTimeout(() => {
//           firedRef.current.add(key);

//           const title = (n.title || "").trim() || "Daily Note";
//           const preview = shortPreview(n.content);

//           toast(
//             <div className="space-y-1">
//               <div className="font-semibold">
//                 ⏰ {t} • {title}
//               </div>
//               {preview ? <div className="text-sm opacity-80">{preview}</div> : null}
//             </div>,
//             { duration: 8000 }
//           );
//         }, diff);

//         timeoutsRef.current.push(timeoutId);
//         count++;
//       }

//       setScheduledCount(count);
//     } catch {
//       setScheduledCount(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     scheduleForToday();

//     const intervalId = window.setInterval(() => {
//       scheduleForToday();
//     }, 60_000);

//     return () => {
//       window.clearInterval(intervalId);
//       clearAllTimeouts();
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [enabled]);

//   const refresh = async () => {
//     firedRef.current.clear(); // allow re-fire (optional)
//     await scheduleForToday();
//   };

//   return (
//     <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//       {/* glow blobs (match your “chart style”) */}
//       <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

//       <CardContent className="p-3">
//         <div className="flex items-center justify-between gap-3">
//           {/* Left */}
//           <div className="min-w-0 flex items-center gap-2">
//             <div className="h-8 w-8 rounded-xl border border-border/60 bg-background/40 backdrop-blur flex items-center justify-center">
//               <Bell className={cn("h-4 w-4", enabled ? "opacity-90" : "opacity-40")} />
//             </div>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <div className="text-sm font-semibold leading-none">Note Alarm</div>

//                 <Badge variant="secondary" className="rounded-full bg-background/40 backdrop-blur border border-border/60">
//                   {todayKey}
//                 </Badge>

//                 <Badge
//                   variant="secondary"
//                   className={cn(
//                     "rounded-full bg-background/40 backdrop-blur border border-border/60",
//                     enabled ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
//                   )}
//                 >
//                   {enabled ? "ON" : "OFF"}
//                 </Badge>

//                 {loading ? (
//                   <Badge variant="secondary" className="rounded-full bg-background/40 backdrop-blur border border-border/60">
//                     syncing...
//                   </Badge>
//                 ) : (
//                   <Badge variant="secondary" className="rounded-full bg-background/40 backdrop-blur border border-border/60">
//                     {scheduledCount} scheduled
//                   </Badge>
//                 )}
//               </div>

//               <div className="mt-1 text-xs text-muted-foreground truncate">
//                 Note time ရောက်ရင် toast alert ပြပေးမယ် (today only)
//               </div>
//             </div>
//           </div>

//           {/* Right actions */}
//           <div className="flex items-center gap-2">
//             <Button
//               variant="outline"
//               size="sm"
//               className="rounded-full bg-background/40 backdrop-blur border-border/60"
//               onClick={refresh}
//               disabled={loading}
//               title="Refresh alarms"
//             >
//               <RefreshCw className={cn("mr-2 h-4 w-4", loading && "animate-spin")} />
//               Refresh
//             </Button>

//             <Button
//               variant="outline"
//               size="sm"
//               className={cn(
//                 "rounded-full bg-background/40 backdrop-blur border-border/60",
//                 !enabled && "opacity-80"
//               )}
//               onClick={() => setEnabled((v) => !v)}
//               disabled={loading}
//               title="Enable/Disable"
//             >
//               {enabled ? <ToggleRight className="mr-2 h-4 w-4" /> : <ToggleLeft className="mr-2 h-4 w-4" />}
//               {enabled ? "Enabled" : "Disabled"}
//             </Button>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
