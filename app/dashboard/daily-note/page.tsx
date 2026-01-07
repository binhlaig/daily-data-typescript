// // // // "use client";

// // // // import { useEffect, useMemo, useState } from "react";
// // // // import { format } from "date-fns";
// // // // import toast from "react-hot-toast";
// // // // import { CalendarIcon, Save, Trash2, Pin } from "lucide-react";

// // // // import { Calendar } from "@/components/ui/calendar";
// // // // import { Button } from "@/components/ui/button";
// // // // import { Input } from "@/components/ui/input";
// // // // import { Textarea } from "@/components/ui/textarea";
// // // // import { Badge } from "@/components/ui/badge";
// // // // import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
// // // // import { cn } from "@/lib/utils";

// // // // type DailyNote = {
// // // //   dateKey: string;
// // // //   title?: string;
// // // //   content?: string;
// // // //   tags?: string[];
// // // //   mood?: string;
// // // //   isPinned?: boolean;
// // // // };

// // // // const toDateKey = (d: Date) => d.toISOString().slice(0, 10);

// // // // export default function DailyNotePage() {
// // // //   const [selected, setSelected] = useState<Date>(new Date());
// // // //   const [note, setNote] = useState<DailyNote | null>(null);
// // // //   const [loading, setLoading] = useState(false);

// // // //   const dateKey = useMemo(() => toDateKey(selected), [selected]);

// // // //   const loadNote = async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await fetch(`/api/daily-note?dateKey=${dateKey}`);
// // // //       const data = await res.json();
// // // //       setNote(
// // // //         data ?? {
// // // //           dateKey,
// // // //           title: "",
// // // //           content: "",
// // // //           tags: [],
// // // //           mood: "",
// // // //           isPinned: false,
// // // //         }
// // // //       );
// // // //     } catch (e) {
// // // //       toast.error("Load failed");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     loadNote();
// // // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // // //   }, [dateKey]);

// // // //   const save = async () => {
// // // //     if (!note) return;
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await fetch("/api/daily-note", {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify(note),
// // // //       });
// // // //       if (!res.ok) throw new Error();
// // // //       const saved = await res.json();
// // // //       setNote(saved);
// // // //       toast.success("Saved ✅");
// // // //     } catch {
// // // //       toast.error("Save failed");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const remove = async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       const res = await fetch(`/api/daily-note?dateKey=${dateKey}`, { method: "DELETE" });
// // // //       if (!res.ok) throw new Error();
// // // //       setNote({
// // // //         dateKey,
// // // //         title: "",
// // // //         content: "",
// // // //         tags: [],
// // // //         mood: "",
// // // //         isPinned: false,
// // // //       });
// // // //       toast.success("Deleted ✅");
// // // //     } catch {
// // // //       toast.error("Delete failed");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
// // // //       {/* Left: Calendar */}
// // // //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// // // //         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
// // // //         <CardHeader className="pb-2">
// // // //           <CardTitle className="text-base flex items-center gap-2">
// // // //             <CalendarIcon className="h-4 w-4" />
// // // //             Daily Notes
// // // //           </CardTitle>
// // // //           <CardDescription className="text-xs">
// // // //             Pick a day and write a note.
// // // //           </CardDescription>
// // // //         </CardHeader>
// // // //         <CardContent>
// // // //           <Calendar mode="single" selected={selected} onSelect={(d) => d && setSelected(d)} />
// // // //           <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
// // // //             <span>Selected</span>
// // // //             <Badge variant="secondary" className="rounded-full">
// // // //               {format(selected, "PPP")}
// // // //             </Badge>
// // // //           </div>
// // // //         </CardContent>
// // // //       </Card>

// // // //       {/* Right: Editor */}
// // // //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// // // //         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />
// // // //         <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

// // // //         <CardHeader className="pb-2">
// // // //           <div className="flex items-start justify-between gap-3">
// // // //             <div className="min-w-0">
// // // //               <CardTitle className="text-base">Note</CardTitle>
// // // //               <CardDescription className="text-xs">
// // // //                 {dateKey} • auto save when you click Save
// // // //               </CardDescription>
// // // //             </div>

// // // //             <div className="flex items-center gap-2">
// // // //               <Button
// // // //                 variant="outline"
// // // //                 className={cn("rounded-full bg-background/40 backdrop-blur", note?.isPinned && "border-violet-500/40")}
// // // //                 onClick={() => setNote((n) => (n ? { ...n, isPinned: !n.isPinned } : n))}
// // // //                 disabled={loading}
// // // //               >
// // // //                 <Pin className="mr-2 h-4 w-4" />
// // // //                 Pin
// // // //               </Button>

// // // //               <Button onClick={save} disabled={loading} className="rounded-full gap-2">
// // // //                 <Save className="h-4 w-4" />
// // // //                 Save
// // // //               </Button>

// // // //               <Button variant="outline" onClick={remove} disabled={loading} className="rounded-full gap-2">
// // // //                 <Trash2 className="h-4 w-4" />
// // // //                 Delete
// // // //               </Button>
// // // //             </div>
// // // //           </div>
// // // //         </CardHeader>

// // // //         <CardContent className="space-y-4">
// // // //           <div className="grid gap-3 sm:grid-cols-2">
// // // //             <div className="space-y-2">
// // // //               <div className="text-xs text-muted-foreground">Title</div>
// // // //               <Input
// // // //                 value={note?.title ?? ""}
// // // //                 onChange={(e) => setNote((n) => (n ? { ...n, title: e.target.value } : n))}
// // // //                 className="bg-background/40 backdrop-blur border-border/60"
// // // //                 placeholder="e.g. Today plan / meeting notes..."
// // // //               />
// // // //             </div>

// // // //             <div className="space-y-2">
// // // //               <div className="text-xs text-muted-foreground">Mood (optional)</div>
// // // //               <Input
// // // //                 value={note?.mood ?? ""}
// // // //                 onChange={(e) => setNote((n) => (n ? { ...n, mood: e.target.value } : n))}
// // // //                 className="bg-background/40 backdrop-blur border-border/60"
// // // //                 placeholder="good / tired / busy..."
// // // //               />
// // // //             </div>
// // // //           </div>

// // // //           <div className="space-y-2">
// // // //             <div className="text-xs text-muted-foreground">Note</div>
// // // //             <Textarea
// // // //               value={note?.content ?? ""}
// // // //               onChange={(e) => setNote((n) => (n ? { ...n, content: e.target.value } : n))}
// // // //               className="min-h-[320px] bg-background/40 backdrop-blur border-border/60"
// // // //               placeholder="Write your daily note here..."
// // // //             />
// // // //           </div>

// // // //           <div className="space-y-2">
// // // //             <div className="text-xs text-muted-foreground">Tags (comma separated)</div>
// // // //             <Input
// // // //               value={(note?.tags ?? []).join(", ")}
// // // //               onChange={(e) =>
// // // //                 setNote((n) =>
// // // //                   n
// // // //                     ? {
// // // //                         ...n,
// // // //                         tags: e.target.value
// // // //                           .split(",")
// // // //                           .map((s) => s.trim())
// // // //                           .filter(Boolean),
// // // //                       }
// // // //                     : n
// // // //                 )
// // // //               }
// // // //               className="bg-background/40 backdrop-blur border-border/60"
// // // //               placeholder="work, study, business..."
// // // //             />
// // // //           </div>
// // // //         </CardContent>
// // // //       </Card>
// // // //     </div>
// // // //   );
// // // // }



// // // "use client";

// // // import { useEffect, useMemo, useState } from "react";
// // // import { format } from "date-fns";
// // // import toast from "react-hot-toast";
// // // import { CalendarIcon, Save, Trash2, Pin, Plus } from "lucide-react";

// // // import { Calendar } from "@/components/ui/calendar";
// // // import { Button } from "@/components/ui/button";
// // // import { Input } from "@/components/ui/input";
// // // import { Textarea } from "@/components/ui/textarea";
// // // import { Badge } from "@/components/ui/badge";
// // // import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
// // // import { cn } from "@/lib/utils";

// // // type NoteItem = {
// // //   _id: string;
// // //   dateKey: string;
// // //   title?: string;
// // //   content?: string;
// // //   tags?: string[];
// // //   mood?: string;
// // //   isPinned?: boolean;
// // //   updatedAt?: string;
// // // };

// // // const toDateKey = (d: Date) => d.toISOString().slice(0, 10);

// // // const emptyDraft = (dateKey: string) => ({
// // //   dateKey,
// // //   title: "",
// // //   content: "",
// // //   tags: [] as string[],
// // //   mood: "",
// // //   isPinned: false,
// // // });

// // // export default function DailyNotePage() {
// // //   const [selected, setSelected] = useState<Date>(new Date());
// // //   const dateKey = useMemo(() => toDateKey(selected), [selected]);

// // //   const [items, setItems] = useState<NoteItem[]>([]);
// // //   const [activeId, setActiveId] = useState<string | null>(null);

// // //   // editor draft (for create or edit)
// // //   const [draft, setDraft] = useState<ReturnType<typeof emptyDraft>>(emptyDraft(dateKey));

// // //   const [loading, setLoading] = useState(false);

// // //   // ✅ Load list for selected day
// // //   const loadItems = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const res = await fetch(`/api/daily-note-items?dateKey=${dateKey}`);
// // //       const data = await res.json();
// // //       const arr: NoteItem[] = Array.isArray(data) ? data : [];
// // //       setItems(arr);

// // //       // auto select first note
// // //       if (arr.length && !activeId) {
// // //         setActiveId(arr[0]._id);
// // //         setDraft({
// // //           dateKey,
// // //           title: arr[0].title ?? "",
// // //           content: arr[0].content ?? "",
// // //           tags: arr[0].tags ?? [],
// // //           mood: arr[0].mood ?? "",
// // //           isPinned: !!arr[0].isPinned,
// // //         });
// // //       }

// // //       // if no items -> reset to new draft
// // //       if (!arr.length) {
// // //         setActiveId(null);
// // //         setDraft(emptyDraft(dateKey));
// // //       }
// // //     } catch (e) {
// // //       toast.error("Load failed");
// // //       setItems([]);
// // //       setActiveId(null);
// // //       setDraft(emptyDraft(dateKey));
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     // date changed -> reset active
// // //     setActiveId(null);
// // //     setDraft(emptyDraft(dateKey));
// // //     loadItems();
// // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // //   }, [dateKey]);

// // //   // ✅ Select note from list
// // //   const selectNote = (n: NoteItem) => {
// // //     setActiveId(n._id);
// // //     setDraft({
// // //       dateKey,
// // //       title: n.title ?? "",
// // //       content: n.content ?? "",
// // //       tags: n.tags ?? [],
// // //       mood: n.mood ?? "",
// // //       isPinned: !!n.isPinned,
// // //     });
// // //   };

// // //   // ✅ New note (clear editor)
// // //   const newNote = () => {
// // //     setActiveId(null);
// // //     setDraft(emptyDraft(dateKey));
// // //   };

// // //   // ✅ Save (create or update)
// // //   const save = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const payload = {
// // //         dateKey,
// // //         title: draft.title,
// // //         content: draft.content,
// // //         tags: draft.tags,
// // //         mood: draft.mood,
// // //         isPinned: draft.isPinned,
// // //       };

// // //       let res: Response;

// // //       if (!activeId) {
// // //         // create
// // //         res = await fetch("/api/daily-note-items", {
// // //           method: "POST",
// // //           headers: { "Content-Type": "application/json" },
// // //           body: JSON.stringify(payload),
// // //         });
// // //       } else {
// // //         // update
// // //         res = await fetch(`/api/daily-note-items/${activeId}`, {
// // //           method: "PATCH",
// // //           headers: { "Content-Type": "application/json" },
// // //           body: JSON.stringify(payload),
// // //         });
// // //       }

// // //       if (!res.ok) throw new Error();
// // //       toast.success("Saved ✅");

// // //       await loadItems();
// // //     } catch {
// // //       toast.error("Save failed");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // ✅ Delete
// // //   const remove = async () => {
// // //     if (!activeId) {
// // //       // deleting draft only
// // //       newNote();
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     try {
// // //       const res = await fetch(`/api/daily-note-items/${activeId}`, { method: "DELETE" });
// // //       if (!res.ok) throw new Error();

// // //       toast.success("Deleted ✅");
// // //       setActiveId(null);
// // //       setDraft(emptyDraft(dateKey));
// // //       await loadItems();
// // //     } catch {
// // //       toast.error("Delete failed");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   // ✅ Pin toggle (in editor)
// // //   const togglePin = () => setDraft((d) => ({ ...d, isPinned: !d.isPinned }));

// // //   return (
// // //     <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
// // //       {/* Left: Calendar + list */}
// // //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// // //         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />

// // //         <CardHeader className="pb-2">
// // //           <CardTitle className="text-base flex items-center gap-2">
// // //             <CalendarIcon className="h-4 w-4" />
// // //             Daily Notes
// // //           </CardTitle>
// // //           <CardDescription className="text-xs">
// // //             Pick a day → create many notes.
// // //           </CardDescription>
// // //         </CardHeader>

// // //         <CardContent className="space-y-4">
// // //           <Calendar mode="single" selected={selected} onSelect={(d) => d && setSelected(d)} />

// // //           <div className="flex items-center justify-between text-xs text-muted-foreground">
// // //             <span>Selected</span>
// // //             <Badge variant="secondary" className="rounded-full">
// // //               {format(selected, "PPP")}
// // //             </Badge>
// // //           </div>

// // //           <Button
// // //             variant="outline"
// // //             className="w-full rounded-full bg-background/40 backdrop-blur"
// // //             onClick={newNote}
// // //             disabled={loading}
// // //           >
// // //             <Plus className="mr-2 h-4 w-4" />
// // //             New Note
// // //           </Button>

// // //           {/* Notes list */}
// // //           <div className="space-y-2">
// // //             <div className="text-xs font-medium text-muted-foreground">
// // //               Notes ({items.length})
// // //             </div>

// // //             {items.length === 0 ? (
// // //               <div className="text-sm text-muted-foreground">No notes yet.</div>
// // //             ) : (
// // //               <div className="space-y-2">
// // //                 {items.map((n) => (
// // //                   <button
// // //                     key={n._id}
// // //                     onClick={() => selectNote(n)}
// // //                     className={cn(
// // //                       "w-full text-left rounded-xl border px-3 py-2 transition",
// // //                       "bg-background/40 backdrop-blur border-border/60 hover:bg-muted/30",
// // //                       activeId === n._id && "border-violet-500/50"
// // //                     )}
// // //                   >
// // //                     <div className="flex items-center justify-between gap-2">
// // //                       <div className="truncate text-sm font-medium">
// // //                         {n.title?.trim() ? n.title : "(No title)"}
// // //                       </div>
// // //                       {n.isPinned ? (
// // //                         <Badge variant="secondary" className="rounded-full text-xs">
// // //                           📌
// // //                         </Badge>
// // //                       ) : null}
// // //                     </div>
// // //                     <div className="mt-1 truncate text-xs text-muted-foreground">
// // //                       {n.content?.trim() ? n.content : "—"}
// // //                     </div>
// // //                   </button>
// // //                 ))}
// // //               </div>
// // //             )}
// // //           </div>
// // //         </CardContent>
// // //       </Card>

// // //       {/* Right: Editor */}
// // //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// // //         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />
// // //         <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

// // //         <CardHeader className="pb-2">
// // //           <div className="flex items-start justify-between gap-3">
// // //             <div className="min-w-0">
// // //               <CardTitle className="text-base">
// // //                 {activeId ? "Edit Note" : "New Note"}
// // //               </CardTitle>
// // //               <CardDescription className="text-xs">
// // //                 {dateKey} • Save creates/updates this note
// // //               </CardDescription>
// // //             </div>

// // //             <div className="flex items-center gap-2">
// // //               <Button
// // //                 variant="outline"
// // //                 className={cn(
// // //                   "rounded-full bg-background/40 backdrop-blur",
// // //                   draft.isPinned && "border-violet-500/40"
// // //                 )}
// // //                 onClick={togglePin}
// // //                 disabled={loading}
// // //               >
// // //                 <Pin className="mr-2 h-4 w-4" />
// // //                 Pin
// // //               </Button>

// // //               <Button onClick={save} disabled={loading} className="rounded-full gap-2">
// // //                 <Save className="h-4 w-4" />
// // //                 Save
// // //               </Button>

// // //               <Button variant="outline" onClick={remove} disabled={loading} className="rounded-full gap-2">
// // //                 <Trash2 className="h-4 w-4" />
// // //                 Delete
// // //               </Button>
// // //             </div>
// // //           </div>
// // //         </CardHeader>

// // //         <CardContent className="space-y-4">
// // //           <div className="grid gap-3 sm:grid-cols-2">
// // //             <div className="space-y-2">
// // //               <div className="text-xs text-muted-foreground">Title</div>
// // //               <Input
// // //                 value={draft.title}
// // //                 onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
// // //                 className="bg-background/40 backdrop-blur border-border/60"
// // //                 placeholder="e.g. Meeting / Tasks / Plan..."
// // //               />
// // //             </div>

// // //             <div className="space-y-2">
// // //               <div className="text-xs text-muted-foreground">Mood (optional)</div>
// // //               <Input
// // //                 value={draft.mood}
// // //                 onChange={(e) => setDraft((d) => ({ ...d, mood: e.target.value }))}
// // //                 className="bg-background/40 backdrop-blur border-border/60"
// // //                 placeholder="good / tired / busy..."
// // //               />
// // //             </div>
// // //           </div>

// // //           <div className="space-y-2">
// // //             <div className="text-xs text-muted-foreground">Note</div>
// // //             <Textarea
// // //               value={draft.content}
// // //               onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
// // //               className="min-h-[320px] bg-background/40 backdrop-blur border-border/60"
// // //               placeholder="Write your daily notes here..."
// // //             />
// // //           </div>

// // //           <div className="space-y-2">
// // //             <div className="text-xs text-muted-foreground">Tags (comma separated)</div>
// // //             <Input
// // //               value={draft.tags.join(", ")}
// // //               onChange={(e) =>
// // //                 setDraft((d) => ({
// // //                   ...d,
// // //                   tags: e.target.value
// // //                     .split(",")
// // //                     .map((s) => s.trim())
// // //                     .filter(Boolean),
// // //                 }))
// // //               }
// // //               className="bg-background/40 backdrop-blur border-border/60"
// // //               placeholder="work, study, business..."
// // //             />
// // //           </div>
// // //         </CardContent>
// // //       </Card>
// // //     </div>
// // //   );
// // // }




// // "use client";

// // import { useEffect, useMemo, useState } from "react";
// // import { format } from "date-fns";
// // import toast from "react-hot-toast";
// // import { CalendarIcon, Save, Trash2, Pin, Plus } from "lucide-react";

// // import { Calendar } from "@/components/ui/calendar";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Badge } from "@/components/ui/badge";
// // import {
// //   Card,
// //   CardHeader,
// //   CardTitle,
// //   CardDescription,
// //   CardContent,
// // } from "@/components/ui/card";
// // import { cn } from "@/lib/utils";

// // type NoteItem = {
// //   _id: string;
// //   dateKey: string; // YYYY-MM-DD
// //   title?: string;
// //   content?: string;
// //   tags?: string[];
// //   mood?: string;
// //   isPinned?: boolean;
// //   updatedAt?: string;
// // };

// // const toDateKey = (d: Date) => d.toISOString().slice(0, 10);

// // const emptyDraft = (dateKey: string) => ({
// //   dateKey,
// //   title: "",
// //   content: "",
// //   tags: [] as string[],
// //   mood: "",
// //   isPinned: false,
// // });

// // export default function DailyNotePage() {
// //   const [selected, setSelected] = useState<Date>(new Date());
// //   const dateKey = useMemo(() => toDateKey(selected), [selected]);

// //   const [items, setItems] = useState<NoteItem[]>([]);
// //   const [activeId, setActiveId] = useState<string | null>(null);

// //   // editor draft (create or edit)
// //   const [draft, setDraft] = useState<ReturnType<typeof emptyDraft>>(
// //     emptyDraft(dateKey)
// //   );

// //   const [loading, setLoading] = useState(false);

// //   // ✅ Load list for selected day
// //   const loadItems = async () => {
// //     setLoading(true);
// //     try {
// //       const res = await fetch(`/api/daily-note-items?dateKey=${dateKey}`, {
// //         method: "GET",
// //       });
// //       if (!res.ok) throw new Error();

// //       const data = await res.json();
// //       const arr: NoteItem[] = Array.isArray(data) ? data : [];

// //       // ✅ nice sorting: pinned first, newest updated first
// //       arr.sort((a, b) => {
// //         const ap = a.isPinned ? 1 : 0;
// //         const bp = b.isPinned ? 1 : 0;
// //         if (bp !== ap) return bp - ap;
// //         return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
// //       });

// //       setItems(arr);

// //       // ✅ keep selection stable
// //       if (arr.length === 0) {
// //         setActiveId(null);
// //         setDraft(emptyDraft(dateKey));
// //         return;
// //       }

// //       // if current activeId not found -> select first
// //       const found = activeId ? arr.find((x) => x._id === activeId) : null;
// //       const pick = found ?? arr[0];

// //       setActiveId(pick._id);
// //       setDraft({
// //         dateKey,
// //         title: pick.title ?? "",
// //         content: pick.content ?? "",
// //         tags: pick.tags ?? [],
// //         mood: pick.mood ?? "",
// //         isPinned: !!pick.isPinned,
// //       });
// //     } catch (e) {
// //       toast.error("Load failed");
// //       setItems([]);
// //       setActiveId(null);
// //       setDraft(emptyDraft(dateKey));
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     // date changed => reset editor + reload
// //     setActiveId(null);
// //     setDraft(emptyDraft(dateKey));
// //     loadItems();
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [dateKey]);

// //   // ✅ Select note from list
// //   const selectNote = (n: NoteItem) => {
// //     setActiveId(n._id);
// //     setDraft({
// //       dateKey,
// //       title: n.title ?? "",
// //       content: n.content ?? "",
// //       tags: n.tags ?? [],
// //       mood: n.mood ?? "",
// //       isPinned: !!n.isPinned,
// //     });
// //   };

// //   // ✅ New note (clear editor) -> Add on Save
// //   const newNote = () => {
// //     setActiveId(null);
// //     setDraft(emptyDraft(dateKey));
// //   };

// //   // ✅ Save (create or update)
// //   const save = async () => {
// //     setLoading(true);
// //     try {
// //       const payload = {
// //         dateKey,
// //         title: draft.title,
// //         content: draft.content,
// //         tags: draft.tags,
// //         mood: draft.mood,
// //         isPinned: draft.isPinned,
// //       };

// //       const res = await fetch(
// //         activeId ? `/api/daily-note-items/${activeId}` : "/api/daily-note-items",
// //         {
// //           method: activeId ? "PATCH" : "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify(payload),
// //         }
// //       );

// //       if (!res.ok) throw new Error();

// //       toast.success(activeId ? "Updated ✅" : "Created ✅");
// //       await loadItems();
// //     } catch {
// //       toast.error("Save failed");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ✅ Delete (delete selected note)
// //   const remove = async () => {
// //     // deleting draft only
// //     if (!activeId) {
// //       newNote();
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const res = await fetch(`/api/daily-note-items/${activeId}`, {
// //         method: "DELETE",
// //       });
// //       if (!res.ok) throw new Error();

// //       toast.success("Deleted ✅");
// //       setActiveId(null);
// //       setDraft(emptyDraft(dateKey));
// //       await loadItems();
// //     } catch {
// //       toast.error("Delete failed");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const togglePin = () =>
// //     setDraft((d) => ({
// //       ...d,
// //       isPinned: !d.isPinned,
// //     }));

// //   return (
// //     <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
// //       {/* Left: Calendar + list */}
// //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// //         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />

// //         <CardHeader className="pb-2">
// //           <CardTitle className="text-base flex items-center gap-2">
// //             <CalendarIcon className="h-4 w-4" />
// //             Daily Notes
// //           </CardTitle>
// //           <CardDescription className="text-xs">
// //             Pick a day → create many notes in this page.
// //           </CardDescription>
// //         </CardHeader>

// //         <CardContent className="space-y-4">
// //           <Calendar
// //             mode="single"
// //             selected={selected}
// //             onSelect={(d) => d && setSelected(d)}
// //           />

// //           <div className="flex items-center justify-between text-xs text-muted-foreground">
// //             <span>Selected</span>
// //             <Badge variant="secondary" className="rounded-full">
// //               {format(selected, "PPP")}
// //             </Badge>
// //           </div>

// //           <Button
// //             variant="outline"
// //             className="w-full rounded-full bg-background/40 backdrop-blur"
// //             onClick={newNote}
// //             disabled={loading}
// //           >
// //             <Plus className="mr-2 h-4 w-4" />
// //             New Note
// //           </Button>

// //           {/* Notes list */}
// //           <div className="space-y-2">
// //             <div className="text-xs font-medium text-muted-foreground">
// //               Notes ({items.length})
// //             </div>

// //             {items.length === 0 ? (
// //               <div className="text-sm text-muted-foreground">No notes yet.</div>
// //             ) : (
// //               <div className="space-y-2">
// //                 {items.map((n) => (
// //                   <button
// //                     key={n._id}
// //                     onClick={() => selectNote(n)}
// //                     className={cn(
// //                       "w-full text-left rounded-xl border px-3 py-2 transition",
// //                       "bg-background/40 backdrop-blur border-border/60 hover:bg-muted/30",
// //                       activeId === n._id && "border-violet-500/50"
// //                     )}
// //                   >
// //                     <div className="flex items-center justify-between gap-2">
// //                       <div className="truncate text-sm font-medium">
// //                         {n.title?.trim() ? n.title : "(No title)"}
// //                       </div>
// //                       {n.isPinned ? (
// //                         <Badge
// //                           variant="secondary"
// //                           className="rounded-full text-xs"
// //                         >
// //                           📌
// //                         </Badge>
// //                       ) : null}
// //                     </div>

// //                     <div className="mt-1 truncate text-xs text-muted-foreground">
// //                       {n.content?.trim() ? n.content : "—"}
// //                     </div>
// //                   </button>
// //                 ))}
// //               </div>
// //             )}
// //           </div>
// //         </CardContent>
// //       </Card>

// //       {/* Right: Editor */}
// //       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
// //         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />
// //         <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

// //         <CardHeader className="pb-2">
// //           <div className="flex items-start justify-between gap-3">
// //             <div className="min-w-0">
// //               <CardTitle className="text-base">
// //                 {activeId ? "Edit Note" : "New Note"}
// //               </CardTitle>
// //               <CardDescription className="text-xs">
// //                 {dateKey} • Save creates/updates this note
// //               </CardDescription>
// //             </div>

// //             <div className="flex items-center gap-2">
// //               <Button
// //                 variant="outline"
// //                 className={cn(
// //                   "rounded-full bg-background/40 backdrop-blur",
// //                   draft.isPinned && "border-violet-500/40"
// //                 )}
// //                 onClick={togglePin}
// //                 disabled={loading}
// //               >
// //                 <Pin className="mr-2 h-4 w-4" />
// //                 Pin
// //               </Button>

// //               <Button
// //                 onClick={save}
// //                 disabled={loading}
// //                 className="rounded-full gap-2"
// //               >
// //                 <Save className="h-4 w-4" />
// //                 Save
// //               </Button>

// //               <Button
// //                 variant="outline"
// //                 onClick={remove}
// //                 disabled={loading}
// //                 className="rounded-full gap-2"
// //               >
// //                 <Trash2 className="h-4 w-4" />
// //                 Delete
// //               </Button>
// //             </div>
// //           </div>
// //         </CardHeader>

// //         <CardContent className="space-y-4">
// //           <div className="grid gap-3 sm:grid-cols-2">
// //             <div className="space-y-2">
// //               <div className="text-xs text-muted-foreground">Title</div>
// //               <Input
// //                 value={draft.title}
// //                 onChange={(e) =>
// //                   setDraft((d) => ({ ...d, title: e.target.value }))
// //                 }
// //                 className="bg-background/40 backdrop-blur border-border/60"
// //                 placeholder="e.g. Meeting / Tasks / Plan..."
// //               />
// //             </div>

// //             <div className="space-y-2">
// //               <div className="text-xs text-muted-foreground">Mood (optional)</div>
// //               <Input
// //                 value={draft.mood}
// //                 onChange={(e) =>
// //                   setDraft((d) => ({ ...d, mood: e.target.value }))
// //                 }
// //                 className="bg-background/40 backdrop-blur border-border/60"
// //                 placeholder="good / tired / busy..."
// //               />
// //             </div>
// //           </div>

// //           <div className="space-y-2">
// //             <div className="text-xs text-muted-foreground">Note</div>
// //             <Textarea
// //               value={draft.content}
// //               onChange={(e) =>
// //                 setDraft((d) => ({ ...d, content: e.target.value }))
// //               }
// //               className="min-h-[320px] bg-background/40 backdrop-blur border-border/60"
// //               placeholder="Write your daily notes here..."
// //             />
// //           </div>

// //           <div className="space-y-2">
// //             <div className="text-xs text-muted-foreground">
// //               Tags (comma separated)
// //             </div>
// //             <Input
// //               value={draft.tags.join(", ")}
// //               onChange={(e) =>
// //                 setDraft((d) => ({
// //                   ...d,
// //                   tags: e.target.value
// //                     .split(",")
// //                     .map((s) => s.trim())
// //                     .filter(Boolean),
// //                 }))
// //               }
// //               className="bg-background/40 backdrop-blur border-border/60"
// //               placeholder="work, study, business..."
// //             />
// //           </div>
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // }



// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { format } from "date-fns";
// import toast from "react-hot-toast";
// import { CalendarIcon, Save, Trash2, Pin, Plus, Clock } from "lucide-react";

// import { Calendar } from "@/components/ui/calendar";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
// } from "@/components/ui/card";
// import { cn } from "@/lib/utils";

// type NoteItem = {
//   _id: string;
//   dateKey: string; // YYYY-MM-DD
//   time?: string;   // ✅ "HH:mm"
//   title?: string;
//   content?: string;
//   tags?: string[];
//   mood?: string;
//   isPinned?: boolean;
//   updatedAt?: string;
// };

// const toDateKey = (d: Date) => d.toISOString().slice(0, 10);

// const emptyDraft = (dateKey: string) => ({
//   dateKey,
//   time: "", // ✅
//   title: "",
//   content: "",
//   tags: [] as string[],
//   mood: "",
//   isPinned: false,
// });

// export default function DailyNotePage() {
//   const [selected, setSelected] = useState<Date>(new Date());
//   const dateKey = useMemo(() => toDateKey(selected), [selected]);

//   const [items, setItems] = useState<NoteItem[]>([]);
//   const [activeId, setActiveId] = useState<string | null>(null);

//   const [draft, setDraft] = useState<ReturnType<typeof emptyDraft>>(
//     emptyDraft(dateKey)
//   );

//   const [loading, setLoading] = useState(false);

//   // ✅ Load list for selected day
//   const loadItems = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`/api/daily-note-items?dateKey=${dateKey}`, {
//         method: "GET",
//       });
//       if (!res.ok) throw new Error();

//       const data = await res.json();
//       const arr: NoteItem[] = Array.isArray(data) ? data : [];

//       // ✅ sorting: pinned first, then time, then updatedAt desc
//       arr.sort((a, b) => {
//         const ap = a.isPinned ? 1 : 0;
//         const bp = b.isPinned ? 1 : 0;
//         if (bp !== ap) return bp - ap;

//         const at = (a.time ?? "").localeCompare(b.time ?? "");
//         const bt = 0;
//         // time ascending
//         if (at !== bt) return at;

//         return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
//       });

//       setItems(arr);

//       if (arr.length === 0) {
//         setActiveId(null);
//         setDraft(emptyDraft(dateKey));
//         return;
//       }

//       const found = activeId ? arr.find((x) => x._id === activeId) : null;
//       const pick = found ?? arr[0];

//       setActiveId(pick._id);
//       setDraft({
//         dateKey,
//         time: pick.time ?? "",
//         title: pick.title ?? "",
//         content: pick.content ?? "",
//         tags: pick.tags ?? [],
//         mood: pick.mood ?? "",
//         isPinned: !!pick.isPinned,
//       });
//     } catch {
//       toast.error("Load failed");
//       setItems([]);
//       setActiveId(null);
//       setDraft(emptyDraft(dateKey));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     setActiveId(null);
//     setDraft(emptyDraft(dateKey));
//     loadItems();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [dateKey]);

//   const selectNote = (n: NoteItem) => {
//     setActiveId(n._id);
//     setDraft({
//       dateKey,
//       time: n.time ?? "",
//       title: n.title ?? "",
//       content: n.content ?? "",
//       tags: n.tags ?? [],
//       mood: n.mood ?? "",
//       isPinned: !!n.isPinned,
//     });
//   };

//   const newNote = () => {
//     setActiveId(null);
//     setDraft(emptyDraft(dateKey));
//   };

//   const save = async () => {
//     setLoading(true);
//     try {
//       const payload = {
//         dateKey,
//         time: draft.time?.trim() || "", // ✅
//         title: draft.title,
//         content: draft.content,
//         tags: draft.tags,
//         mood: draft.mood,
//         isPinned: draft.isPinned,
//       };

//       const res = await fetch(
//         activeId ? `/api/daily-note-items/${activeId}` : "/api/daily-note-items",
//         {
//           method: activeId ? "PATCH" : "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );
//       if (!res.ok) throw new Error();

//       toast.success(activeId ? "Updated ✅" : "Created ✅");
//       await loadItems();
//     } catch {
//       toast.error("Save failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const remove = async () => {
//     if (!activeId) {
//       newNote();
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(`/api/daily-note-items/${activeId}`, {
//         method: "DELETE",
//       });
//       if (!res.ok) throw new Error();

//       toast.success("Deleted ✅");
//       setActiveId(null);
//       setDraft(emptyDraft(dateKey));
//       await loadItems();
//     } catch {
//       toast.error("Delete failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const togglePin = () =>
//     setDraft((d) => ({
//       ...d,
//       isPinned: !d.isPinned,
//     }));

//   return (
//     <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
//       {/* Left: Calendar + list */}
//       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />

//         <CardHeader className="pb-2">
//           <CardTitle className="text-base flex items-center gap-2">
//             <CalendarIcon className="h-4 w-4" />
//             Daily Notes
//           </CardTitle>
//           <CardDescription className="text-xs">
//             Pick a day → create many notes (with time).
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="space-y-4">
//           <Calendar
//             mode="single"
//             selected={selected}
//             onSelect={(d) => d && setSelected(d)}
//           />

//           <div className="flex items-center justify-between text-xs text-muted-foreground">
//             <span>Selected</span>
//             <Badge variant="secondary" className="rounded-full">
//               {format(selected, "PPP")}
//             </Badge>
//           </div>

//           <Button
//             variant="outline"
//             className="w-full rounded-full bg-background/40 backdrop-blur"
//             onClick={newNote}
//             disabled={loading}
//           >
//             <Plus className="mr-2 h-4 w-4" />
//             New Note
//           </Button>

//           {/* Notes list */}
//           <div className="space-y-2">
//             <div className="text-xs font-medium text-muted-foreground">
//               Notes ({items.length})
//             </div>

//             {items.length === 0 ? (
//               <div className="text-sm text-muted-foreground">No notes yet.</div>
//             ) : (
//               <div className="space-y-2">
//                 {items.map((n) => (
//                   <button
//                     key={n._id}
//                     onClick={() => selectNote(n)}
//                     className={cn(
//                       "w-full text-left rounded-xl border px-3 py-2 transition",
//                       "bg-background/40 backdrop-blur border-border/60 hover:bg-muted/30",
//                       activeId === n._id && "border-violet-500/50"
//                     )}
//                   >
//                     <div className="flex items-center justify-between gap-2">
//                       <div className="truncate text-sm font-medium">
//                         {n.title?.trim() ? n.title : "(No title)"}
//                       </div>

//                       <div className="flex items-center gap-2">
//                         {n.time ? (
//                           <Badge variant="secondary" className="rounded-full text-xs gap-1">
//                             <Clock className="h-3 w-3" />
//                             {n.time}
//                           </Badge>
//                         ) : null}
//                         {n.isPinned ? (
//                           <Badge variant="secondary" className="rounded-full text-xs">
//                             📌
//                           </Badge>
//                         ) : null}
//                       </div>
//                     </div>

//                     <div className="mt-1 truncate text-xs text-muted-foreground">
//                       {n.content?.trim() ? n.content : "—"}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CardContent>
//       </Card>

//       {/* Right: Editor */}
//       <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
//         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

//         <CardHeader className="pb-2">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <CardTitle className="text-base">
//                 {activeId ? "Edit Note" : "New Note"}
//               </CardTitle>
//               <CardDescription className="text-xs">
//                 {dateKey} • Save creates/updates this note
//               </CardDescription>
//             </div>

//             <div className="flex items-center gap-2">
//               <Button
//                 variant="outline"
//                 className={cn(
//                   "rounded-full bg-background/40 backdrop-blur",
//                   draft.isPinned && "border-violet-500/40"
//                 )}
//                 onClick={togglePin}
//                 disabled={loading}
//               >
//                 <Pin className="mr-2 h-4 w-4" />
//                 Pin
//               </Button>

//               <Button
//                 onClick={save}
//                 disabled={loading}
//                 className="rounded-full gap-2"
//               >
//                 <Save className="h-4 w-4" />
//                 Save
//               </Button>

//               <Button
//                 variant="outline"
//                 onClick={remove}
//                 disabled={loading}
//                 className="rounded-full gap-2"
//               >
//                 <Trash2 className="h-4 w-4" />
//                 Delete
//               </Button>
//             </div>
//           </div>
//         </CardHeader>

//         <CardContent className="space-y-4">
//           <div className="grid gap-3 sm:grid-cols-3">
//             {/* ✅ time */}
//             <div className="space-y-2">
//               <div className="text-xs text-muted-foreground">Time</div>
//               <Input
//                 type="time"
//                 value={draft.time}
//                 onChange={(e) =>
//                   setDraft((d) => ({ ...d, time: e.target.value }))
//                 }
//                 className="bg-background/40 backdrop-blur border-border/60"
//               />
//             </div>

//             <div className="space-y-2 sm:col-span-2">
//               <div className="text-xs text-muted-foreground">Title</div>
//               <Input
//                 value={draft.title}
//                 onChange={(e) =>
//                   setDraft((d) => ({ ...d, title: e.target.value }))
//                 }
//                 className="bg-background/40 backdrop-blur border-border/60"
//                 placeholder="e.g. Meeting / Tasks / Plan..."
//               />
//             </div>
//           </div>

//           <div className="grid gap-3 sm:grid-cols-2">
//             <div className="space-y-2">
//               <div className="text-xs text-muted-foreground">Mood (optional)</div>
//               <Input
//                 value={draft.mood}
//                 onChange={(e) =>
//                   setDraft((d) => ({ ...d, mood: e.target.value }))
//                 }
//                 className="bg-background/40 backdrop-blur border-border/60"
//                 placeholder="good / tired / busy..."
//               />
//             </div>

//             <div className="space-y-2">
//               <div className="text-xs text-muted-foreground">
//                 Tags (comma separated)
//               </div>
//               <Input
//                 value={draft.tags.join(", ")}
//                 onChange={(e) =>
//                   setDraft((d) => ({
//                     ...d,
//                     tags: e.target.value
//                       .split(",")
//                       .map((s) => s.trim())
//                       .filter(Boolean),
//                   }))
//                 }
//                 className="bg-background/40 backdrop-blur border-border/60"
//                 placeholder="work, study, business..."
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <div className="text-xs text-muted-foreground">Note</div>
//             <Textarea
//               value={draft.content}
//               onChange={(e) =>
//                 setDraft((d) => ({ ...d, content: e.target.value }))
//               }
//               className="min-h-[320px] bg-background/40 backdrop-blur border-border/60"
//               placeholder="Write your daily notes here..."
//             />
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }



"use client";

import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import toast from "react-hot-toast";
import { CalendarIcon, Save, Trash2, Pin, Plus, Clock } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type NoteItem = {
  _id: string;
  dateKey: string; // YYYY-MM-DD
  time?: string; // "HH:mm"
  title?: string;
  content?: string;
  tags?: string[];
  mood?: string;
  isPinned?: boolean;
  updatedAt?: string;
};

const toDateKey = (d: Date) => d.toISOString().slice(0, 10);

// ✅ local HH:mm
const nowHHmm = () => {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
};

const emptyDraft = (dateKey: string) => ({
  dateKey,
  time: "", // default empty
  title: "",
  content: "",
  tags: [] as string[],
  mood: "",
  isPinned: false,
});

export default function DailyNotePage() {
  const [selected, setSelected] = useState<Date>(new Date());
  const dateKey = useMemo(() => toDateKey(selected), [selected]);

  const [items, setItems] = useState<NoteItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const [draft, setDraft] = useState<ReturnType<typeof emptyDraft>>(
    emptyDraft(dateKey)
  );

  const [loading, setLoading] = useState(false);

  // ✅ sorting helper: empty time goes last
  const timeKey = (t?: string) => {
    const tt = (t ?? "").trim();
    return tt ? tt : "99:99";
  };

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/daily-note-items?dateKey=${dateKey}`);
      if (!res.ok) throw new Error();

      const data = await res.json();
      const arr: NoteItem[] = Array.isArray(data) ? data : [];

      // ✅ pinned first, then time asc, then updatedAt desc
      arr.sort((a, b) => {
        const ap = a.isPinned ? 1 : 0;
        const bp = b.isPinned ? 1 : 0;
        if (bp !== ap) return bp - ap;

        const at = timeKey(a.time).localeCompare(timeKey(b.time));
        if (at !== 0) return at;

        return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
      });

      setItems(arr);

      if (arr.length === 0) {
        setActiveId(null);
        setDraft(emptyDraft(dateKey));
        return;
      }

      const found = activeId ? arr.find((x) => x._id === activeId) : null;
      const pick = found ?? arr[0];

      setActiveId(pick._id);
      setDraft({
        dateKey,
        time: pick.time ?? "",
        title: pick.title ?? "",
        content: pick.content ?? "",
        tags: pick.tags ?? [],
        mood: pick.mood ?? "",
        isPinned: !!pick.isPinned,
      });
    } catch {
      toast.error("Load failed");
      setItems([]);
      setActiveId(null);
      setDraft(emptyDraft(dateKey));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setActiveId(null);
    setDraft(emptyDraft(dateKey));
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateKey]);

  const selectNote = (n: NoteItem) => {
    setActiveId(n._id);
    setDraft({
      dateKey,
      time: n.time ?? "",
      title: n.title ?? "",
      content: n.content ?? "",
      tags: n.tags ?? [],
      mood: n.mood ?? "",
      isPinned: !!n.isPinned,
    });
  };

  const newNote = () => {
    setActiveId(null);
    // ✅ default time auto set (မလိုချင်ရင် nowHHmm() ကို "" ပြန်ထား)
    setDraft({ ...emptyDraft(dateKey), time: nowHHmm() });
  };

  const save = async () => {
    setLoading(true);
    try {
      const payload = {
        dateKey,
        time: (draft.time ?? "").trim(), // "HH:mm" or ""
        title: draft.title,
        content: draft.content,
        tags: draft.tags,
        mood: draft.mood,
        isPinned: draft.isPinned,
      };

      const res = await fetch(
        activeId ? `/api/daily-note-items/${activeId}` : "/api/daily-note-items",
        {
          method: activeId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) throw new Error();

      toast.success(activeId ? "Updated ✅" : "Created ✅");
      await loadItems();
    } catch {
      toast.error("Save failed");
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!activeId) {
      newNote();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/daily-note-items/${activeId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();

      toast.success("Deleted ✅");
      setActiveId(null);
      setDraft(emptyDraft(dateKey));
      await loadItems();
    } catch {
      toast.error("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  const togglePin = () =>
    setDraft((d) => ({
      ...d,
      isPinned: !d.isPinned,
    }));

  return (
    <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
      {/* Left: Calendar + list */}
      <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />

        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarIcon className="h-4 w-4" />
            Daily Notes
          </CardTitle>
          <CardDescription className="text-xs">
            Pick a day → create many notes (with time).
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Calendar
            mode="single"
            selected={selected}
            onSelect={(d) => d && setSelected(d)}
          />

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Selected</span>
            <Badge variant="secondary" className="rounded-full">
              {format(selected, "PPP")}
            </Badge>
          </div>

          <Button
            variant="outline"
            className="w-full rounded-full bg-background/40 backdrop-blur"
            onClick={newNote}
            disabled={loading}
          >
            <Plus className="mr-2 h-4 w-4" />
            New Note
          </Button>

          {/* Notes list */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-muted-foreground">
              Notes ({items.length})
            </div>

            {items.length === 0 ? (
              <div className="text-sm text-muted-foreground">No notes yet.</div>
            ) : (
              <div className="space-y-2">
                {items.map((n) => (
                  <button
                    key={n._id}
                    onClick={() => selectNote(n)}
                    className={cn(
                      "w-full text-left rounded-xl border px-3 py-2 transition",
                      "bg-background/40 backdrop-blur border-border/60 hover:bg-muted/30",
                      activeId === n._id && "border-violet-500/50"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="truncate text-sm font-medium">
                        {n.title?.trim() ? n.title : "(No title)"}
                      </div>

                      <div className="flex items-center gap-2">
                        {n.time ? (
                          <Badge
                            variant="secondary"
                            className="rounded-full text-xs gap-1"
                          >
                            <Clock className="h-3 w-3" />
                            {n.time}
                          </Badge>
                        ) : null}
                        {n.isPinned ? (
                          <Badge
                            variant="secondary"
                            className="rounded-full text-xs"
                          >
                            📌
                          </Badge>
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-1 truncate text-xs text-muted-foreground">
                      {n.content?.trim() ? n.content : "—"}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Right: Editor */}
      <Card className="overflow-hidden relative border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm">
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-base">
                {activeId ? "Edit Note" : "New Note"}
              </CardTitle>
              <CardDescription className="text-xs">
                {dateKey} • Save creates/updates this note
              </CardDescription>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className={cn(
                  "rounded-full bg-background/40 backdrop-blur",
                  draft.isPinned && "border-violet-500/40"
                )}
                onClick={togglePin}
                disabled={loading}
              >
                <Pin className="mr-2 h-4 w-4" />
                Pin
              </Button>

              <Button
                onClick={save}
                disabled={loading}
                className="rounded-full gap-2"
              >
                <Save className="h-4 w-4" />
                Save
              </Button>

              <Button
                variant="outline"
                onClick={remove}
                disabled={loading}
                className="rounded-full gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {/* ✅ time */}
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">Time</div>
              <Input
                type="time"
                value={draft.time}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, time: e.target.value }))
                }
                className="bg-background/40 backdrop-blur border-border/60"
              />
              <div className="text-[11px] text-muted-foreground">
                (Optional) HH:mm
              </div>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <div className="text-xs text-muted-foreground">Title</div>
              <Input
                value={draft.title}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, title: e.target.value }))
                }
                className="bg-background/40 backdrop-blur border-border/60"
                placeholder="e.g. Meeting / Tasks / Plan..."
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">Mood (optional)</div>
              <Input
                value={draft.mood}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, mood: e.target.value }))
                }
                className="bg-background/40 backdrop-blur border-border/60"
                placeholder="good / tired / busy..."
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">
                Tags (comma separated)
              </div>
              <Input
                value={draft.tags.join(", ")}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    tags: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  }))
                }
                className="bg-background/40 backdrop-blur border-border/60"
                placeholder="work, study, business..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">Note</div>
            <Textarea
              value={draft.content}
              onChange={(e) =>
                setDraft((d) => ({ ...d, content: e.target.value }))
              }
              className="min-h-[320px] bg-background/40 backdrop-blur border-border/60"
              placeholder="Write your daily notes here..."
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
