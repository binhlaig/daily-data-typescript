



"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { CodeNote } from "@/types/code-note";
import { loadNotes, saveNotes, uid } from "@/lib/codeNotes";
import CodeEditor from "@/components/note/CodeEditor";

type Note = CodeNote & {
  tags?: string[];
  folder?: string;
  pinned?: boolean;
  starred?: boolean;
};

const LANGS = ["typescript", "javascript", "python", "bash", "json"] as const;
type Lang = (typeof LANGS)[number];

type Tab = "library" | "preview" | "new";

function nf(s?: string) {
  return (s ?? "").trim();
}
function parseTags(s: string) {
  return s
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export default function CodeVaultPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  // tabs
  const [tab, setTab] = useState<Tab>("library");

  // search only
  const [q, setQ] = useState("");

  // create
  const [newTitle, setNewTitle] = useState("");
  const [newLang, setNewLang] = useState<Lang>("typescript");
  const [newCode, setNewCode] = useState("");
  const [newTags, setNewTags] = useState("");
  const [newFolder, setNewFolder] = useState("");

  // edit
  const [isEditing, setIsEditing] = useState(false);
  const [eTitle, setETitle] = useState("");
  const [eLang, setELang] = useState<Lang>("typescript");
  const [eCode, setECode] = useState("");
  const [eTags, setETags] = useState("");
  const [eFolder, setEFolder] = useState("");

  // autosave debounce
  const autosaveTimer = useRef<any>(null);

  useEffect(() => {
    const initial = ((loadNotes() as Note[]) ?? []).map((n) => ({
      ...n,
      folder: nf(n.folder),
      tags: n.tags ?? [],
      pinned: !!n.pinned,
      starred: !!n.starred,
    }));
    setNotes(initial);
    setActiveId(initial[0]?.id ?? null);
  }, []);

  const active = useMemo(
    () => notes.find((n) => n.id === activeId) ?? null,
    [notes, activeId]
  );

  // search filter only
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    const matchQuery = (n: Note) => {
      if (!query) return true;
      const inTitle = (n.title ?? "").toLowerCase().includes(query);
      const inCode = (n.code ?? "").toLowerCase().includes(query);
      const inTags = (n.tags ?? []).join(",").toLowerCase().includes(query);
      return inTitle || inCode || inTags;
    };

    const next = notes.filter(matchQuery).slice();

    // pinned first, then latest updated
    next.sort((a, b) => {
      const ap = a.pinned ? 1 : 0;
      const bp = b.pinned ? 1 : 0;
      if (bp !== ap) return bp - ap;
      return (b.updatedAt ?? 0) - (a.updatedAt ?? 0);
    });

    return next;
  }, [notes, q]);

  // keep active valid
  useEffect(() => {
    if (!activeId) return;
    if (!filtered.some((n) => n.id === activeId)) {
      setActiveId(filtered[0]?.id ?? null);
      setIsEditing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const persist = (next: Note[]) => {
    setNotes(next);
    saveNotes(next);
  };

  /* -------- actions -------- */

  const create = () => {
    if (!newTitle.trim() || !newCode.trim()) {
      toast.error("Title နဲ့ Code ကို ဖြည့်ပါ");
      return;
    }
    const now = Date.now();
    const n: Note = {
      id: uid(),
      title: newTitle.trim(),
      language: newLang,
      code: newCode.trim(),
      tags: parseTags(newTags),
      folder: nf(newFolder),
      pinned: false,
      starred: false,
      createdAt: now,
      updatedAt: now,
    };
    const next = [n, ...notes];
    persist(next);

    setActiveId(n.id);
    setNewTitle("");
    setNewCode("");
    setNewTags("");
    setNewFolder("");
    setNewLang("typescript");

    toast.success("Saved ✅");
    setTab("preview");
  };

  const startEdit = () => {
    if (!active) return;
    setIsEditing(true);
    setETitle(active.title);
    setELang(active.language as Lang);
    setECode(active.code);
    setETags((active.tags ?? []).join(", "));
    setEFolder(active.folder ?? "");
  };

  const update = (silent?: boolean) => {
    if (!active) return;

    if (!eTitle.trim() || !eCode.trim()) {
      if (!silent) toast.error("Title နဲ့ Code ကို ဖြည့်ပါ");
      return;
    }

    const next = notes.map((n) =>
      n.id === active.id
        ? {
            ...n,
            title: eTitle.trim(),
            language: eLang,
            code: eCode,
            tags: parseTags(eTags),
            folder: nf(eFolder),
            updatedAt: Date.now(),
          }
        : n
    );

    persist(next);
    setIsEditing(false);
    if (!silent) toast.success("Updated ✨");
  };

  useEffect(() => {
    if (!isEditing) return;
    clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(() => {
      update(true);
      toast("Auto-saved 💾", { duration: 1100 });
    }, 1500);
    return () => clearTimeout(autosaveTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditing, eTitle, eLang, eCode, eTags, eFolder]);

  const togglePinned = (id: string) => {
    const next = notes.map((n) =>
      n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n
    );
    persist(next);
  };

  const toggleStarred = (id: string) => {
    const next = notes.map((n) =>
      n.id === id ? { ...n, starred: !n.starred, updatedAt: Date.now() } : n
    );
    persist(next);
  };

  const copyActive = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.code);
      toast.success("Copied 📋");
    } catch {
      toast.error("Copy failed");
    }
  };

  /* -------- UI -------- */

  return (
    <div className="mx-auto h-[calc(100vh-80px)] w-full max-w-7xl overflow-hidden p-6">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-2xl font-semibold">🗄️ Code Vault</div>
          <div className="text-xs text-muted-foreground">
            Main only • Tabs + Search
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title / code / tags..."
            className="w-[320px] rounded-lg border px-3 py-2 text-sm"
          />

          <button
            type="button"
            onClick={() => setTab("new")}
            className="rounded-lg bg-black px-3 py-2 text-sm text-white"
          >
            + New
          </button>
        </div>
      </div>

      {/* Main ONLY */}
      <main className="h-full overflow-hidden rounded-xl border">
        {/* Tabs header */}
        <div className="flex items-center justify-between border-b px-3 py-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("library")}
              className={[
                "rounded-lg px-3 py-1 text-sm",
                tab === "library" ? "bg-muted" : "hover:bg-muted/60",
              ].join(" ")}
            >
              Library
            </button>
            <button
              type="button"
              onClick={() => setTab("preview")}
              className={[
                "rounded-lg px-3 py-1 text-sm",
                tab === "preview" ? "bg-muted" : "hover:bg-muted/60",
              ].join(" ")}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => setTab("new")}
              className={[
                "rounded-lg px-3 py-1 text-sm",
                tab === "new" ? "bg-muted" : "hover:bg-muted/60",
              ].join(" ")}
            >
              New
            </button>
          </div>

          {/* quick actions */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyActive}
              className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
            >
              Copy
            </button>

            {active && (
              <>
                <button
                  type="button"
                  onClick={() => togglePinned(active.id)}
                  className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
                >
                  {active.pinned ? "Unpin" : "Pin"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleStarred(active.id)}
                  className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
                >
                  {active.starred ? "Unstar" : "Star"}
                </button>
              </>
            )}

            {active && !isEditing && (
              <button
                type="button"
                onClick={() => {
                  startEdit();
                  setTab("preview");
                }}
                className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
              >
                Edit
              </button>
            )}
          </div>
        </div>

        {/* Tabs body */}
        {tab === "library" && (
          <div className="h-full overflow-auto p-3">
            {filtered.length === 0 ? (
              <div className="rounded-lg border p-3 text-sm text-muted-foreground">
                No snippets found.
              </div>
            ) : (
              <div className="grid gap-3">
                {filtered.map((n) => (
                  <div
                    key={n.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      setActiveId(n.id);
                      setIsEditing(false);
                      setTab("preview");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(n.id);
                        setIsEditing(false);
                        setTab("preview");
                      }
                    }}
                    className={[
                      "cursor-pointer rounded-xl border p-4 hover:bg-muted/60",
                      n.id === activeId ? "bg-muted" : "",
                    ].join(" ")}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-base font-semibold">
                          {n.pinned ? "📌 " : ""}
                          {n.starred ? "⭐ " : ""}
                          {n.title}
                        </div>

                        <div className="mt-1 text-xs text-muted-foreground">
                          {n.language} • {nf(n.folder) || "Unfiled"} •{" "}
                          {(n.tags ?? []).join(", ") || "no tags"}
                        </div>

                        <div className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                          {n.code}
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePinned(n.id);
                          }}
                          className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
                        >
                          {n.pinned ? "Unpin" : "Pin"}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStarred(n.id);
                          }}
                          className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
                        >
                          {n.starred ? "Unstar" : "Star"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "preview" && (
          <div className="h-full overflow-auto p-3">
            {!active ? (
              <div className="rounded-lg border p-3 text-sm text-muted-foreground">
                Select a snippet in Library tab.
              </div>
            ) : !isEditing ? (
              <div className="grid gap-3">
                <div>
                  <div className="text-xl font-semibold">{active.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {active.language} • {nf(active.folder) || "Unfiled"} •{" "}
                    {(active.tags ?? []).join(", ") || "no tags"}
                  </div>
                </div>

                <CodeEditor
                  code={active.code}
                  language={active.language}
                  onChange={() => {}}
                  readOnly
                  height={560}
                />
              </div>
            ) : (
              <div className="grid gap-2">
                <input
                  value={eTitle}
                  onChange={(e) => setETitle(e.target.value)}
                  className="rounded-lg border px-3 py-2"
                  placeholder="Title"
                />

                <div className="grid gap-2 md:grid-cols-2">
                  <input
                    value={eFolder}
                    onChange={(e) => setEFolder(e.target.value)}
                    className="rounded-lg border px-3 py-2"
                    placeholder="Folder"
                  />
                  <input
                    value={eTags}
                    onChange={(e) => setETags(e.target.value)}
                    className="rounded-lg border px-3 py-2"
                    placeholder="Tags (comma separated)"
                  />
                </div>

                <select
                  value={eLang}
                  onChange={(e) => setELang(e.target.value as Lang)}
                  className="w-fit rounded-lg border px-3 py-2"
                >
                  {LANGS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>

                <CodeEditor code={eCode} language={eLang} onChange={setECode} height={560} />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => update(false)}
                    className="rounded-lg bg-black px-4 py-2 text-white"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg border px-4 py-2"
                  >
                    Cancel
                  </button>
                </div>

                <div className="text-xs text-muted-foreground">
                  Auto-save after 1.5s while typing
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "new" && (
          <div className="h-full overflow-auto p-3">
            <div className="grid gap-3 rounded-xl border p-4">
              <div className="text-lg font-semibold">Create New Snippet</div>

              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Title..."
                className="rounded-lg border px-3 py-2"
              />

              <div className="grid gap-2 md:grid-cols-2">
                <input
                  value={newFolder}
                  onChange={(e) => setNewFolder(e.target.value)}
                  placeholder="Folder"
                  className="rounded-lg border px-3 py-2"
                />
                <input
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="tags: api, auth"
                  className="rounded-lg border px-3 py-2"
                />
              </div>

              <select
                value={newLang}
                onChange={(e) => setNewLang(e.target.value as Lang)}
                className="w-fit rounded-lg border px-3 py-2"
              >
                {LANGS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>

              <CodeEditor code={newCode} language={newLang} onChange={setNewCode} height={560} />

              <button
                type="button"
                onClick={create}
                className="w-fit rounded-lg bg-black px-4 py-2 text-white"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}





// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import toast from "react-hot-toast";
// import { CodeNote } from "@/types/code-note";
// import { loadNotes, saveNotes, uid } from "@/lib/codeNotes";
// import CodeEditor from "@/components/note/CodeEditor";

// // ✅ Aceternity UI components (shadcn add လုပ်ပြီးလာတဲ့ path ကို project အတိုင်းညှိပါ)
// import { Tabs } from "@/components/ui/tabs";
// import { HoverEffect } from "@/components/ui/card-hover-effect";
// import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";

// type Note = CodeNote & {
//   tags?: string[];
//   folder?: string;
//   pinned?: boolean;
//   starred?: boolean;
// };

// const LANGS = ["typescript", "javascript", "python", "bash", "json"] as const;
// type Lang = (typeof LANGS)[number];

// function nf(s?: string) {
//   return (s ?? "").trim();
// }
// function parseTags(s: string) {
//   return s
//     .split(",")
//     .map((t) => t.trim())
//     .filter(Boolean);
// }

// export default function CodeVaultPage() {
//   const [notes, setNotes] = useState<Note[]>([]);
//   const [activeId, setActiveId] = useState<string | null>(null);

//   // search only
//   const [q, setQ] = useState("");

//   // create
//   const [newTitle, setNewTitle] = useState("");
//   const [newLang, setNewLang] = useState<Lang>("typescript");
//   const [newCode, setNewCode] = useState("");
//   const [newTags, setNewTags] = useState("");
//   const [newFolder, setNewFolder] = useState("");

//   // edit
//   const [isEditing, setIsEditing] = useState(false);
//   const [eTitle, setETitle] = useState("");
//   const [eLang, setELang] = useState<Lang>("typescript");
//   const [eCode, setECode] = useState("");
//   const [eTags, setETags] = useState("");
//   const [eFolder, setEFolder] = useState("");

//   // autosave debounce
//   const autosaveTimer = useRef<any>(null);

//   useEffect(() => {
//     const initial = ((loadNotes() as Note[]) ?? []).map((n) => ({
//       ...n,
//       folder: nf(n.folder),
//       tags: n.tags ?? [],
//       pinned: !!n.pinned,
//       starred: !!n.starred,
//     }));
//     setNotes(initial);
//     setActiveId(initial[0]?.id ?? null);
//   }, []);

//   const active = useMemo(
//     () => notes.find((n) => n.id === activeId) ?? null,
//     [notes, activeId]
//   );

//   // search filter only
//   const filtered = useMemo(() => {
//     const query = q.trim().toLowerCase();

//     const matchQuery = (n: Note) => {
//       if (!query) return true;
//       const inTitle = (n.title ?? "").toLowerCase().includes(query);
//       const inCode = (n.code ?? "").toLowerCase().includes(query);
//       const inTags = (n.tags ?? []).join(",").toLowerCase().includes(query);
//       return inTitle || inCode || inTags;
//     };

//     const next = notes.filter(matchQuery).slice();

//     // pinned first, then latest updated
//     next.sort((a, b) => {
//       const ap = a.pinned ? 1 : 0;
//       const bp = b.pinned ? 1 : 0;
//       if (bp !== ap) return bp - ap;
//       return (b.updatedAt ?? 0) - (a.updatedAt ?? 0);
//     });

//     return next;
//   }, [notes, q]);

//   // keep active valid
//   useEffect(() => {
//     if (!activeId) return;
//     if (!filtered.some((n) => n.id === activeId)) {
//       setActiveId(filtered[0]?.id ?? null);
//       setIsEditing(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [q]);

//   const persist = (next: Note[]) => {
//     setNotes(next);
//     saveNotes(next);
//   };

//   /* -------- actions -------- */

//   const create = () => {
//     if (!newTitle.trim() || !newCode.trim()) {
//       toast.error("Title နဲ့ Code ကို ဖြည့်ပါ");
//       return;
//     }
//     const now = Date.now();
//     const n: Note = {
//       id: uid(),
//       title: newTitle.trim(),
//       language: newLang,
//       code: newCode.trim(),
//       tags: parseTags(newTags),
//       folder: nf(newFolder),
//       pinned: false,
//       starred: false,
//       createdAt: now,
//       updatedAt: now,
//     };
//     const next = [n, ...notes];
//     persist(next);

//     setActiveId(n.id);
//     setNewTitle("");
//     setNewCode("");
//     setNewTags("");
//     setNewFolder("");
//     setNewLang("typescript");

//     toast.success("Saved ✅");
//   };

//   const startEdit = () => {
//     if (!active) return;
//     setIsEditing(true);
//     setETitle(active.title);
//     setELang(active.language as Lang);
//     setECode(active.code);
//     setETags((active.tags ?? []).join(", "));
//     setEFolder(active.folder ?? "");
//   };

//   const update = (silent?: boolean) => {
//     if (!active) return;

//     if (!eTitle.trim() || !eCode.trim()) {
//       if (!silent) toast.error("Title နဲ့ Code ကို ဖြည့်ပါ");
//       return;
//     }

//     const next = notes.map((n) =>
//       n.id === active.id
//         ? {
//             ...n,
//             title: eTitle.trim(),
//             language: eLang,
//             code: eCode,
//             tags: parseTags(eTags),
//             folder: nf(eFolder),
//             updatedAt: Date.now(),
//           }
//         : n
//     );

//     persist(next);
//     setIsEditing(false);
//     if (!silent) toast.success("Updated ✨");
//   };

//   useEffect(() => {
//     if (!isEditing) return;
//     clearTimeout(autosaveTimer.current);
//     autosaveTimer.current = setTimeout(() => {
//       update(true);
//       toast("Auto-saved 💾", { duration: 1100 });
//     }, 1500);
//     return () => clearTimeout(autosaveTimer.current);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isEditing, eTitle, eLang, eCode, eTags, eFolder]);

//   const togglePinned = (id: string) => {
//     const next = notes.map((n) =>
//       n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n
//     );
//     persist(next);
//   };

//   const toggleStarred = (id: string) => {
//     const next = notes.map((n) =>
//       n.id === id ? { ...n, starred: !n.starred, updatedAt: Date.now() } : n
//     );
//     persist(next);
//   };

//   const copyActive = async () => {
//     if (!active) return;
//     try {
//       await navigator.clipboard.writeText(active.code);
//       toast.success("Copied 📋");
//     } catch {
//       toast.error("Copy failed");
//     }
//   };

//   /* -------- Aceternity data -------- */

//   const libraryItems = useMemo(() => {
//     return filtered.map((n) => ({
//       title: `${n.pinned ? "📌 " : ""}${n.starred ? "⭐ " : ""}${n.title}`,
//       description: `${n.language} • ${nf(n.folder) || "Unfiled"} • ${
//         (n.tags ?? []).join(", ") || "no tags"
//       }`,
//       link: (
//         <div className="flex flex-wrap gap-2">
//           <button
//             type="button"
//             onClick={() => {
//               setActiveId(n.id);
//               setIsEditing(false);
//             }}
//             className="rounded-lg border px-3 py-1 text-xs hover:bg-muted/60"
//           >
//             Open
//           </button>
//           <button
//             type="button"
//             onClick={() => togglePinned(n.id)}
//             className="rounded-lg border px-3 py-1 text-xs hover:bg-muted/60"
//           >
//             {n.pinned ? "Unpin" : "Pin"}
//           </button>
//           <button
//             type="button"
//             onClick={() => toggleStarred(n.id)}
//             className="rounded-lg border px-3 py-1 text-xs hover:bg-muted/60"
//           >
//             {n.starred ? "Unstar" : "Star"}
//           </button>
//         </div>
//       ),
//     }));
//   }, [filtered, notes]);

//   const searchPlaceholders = useMemo(
//     () => [
//       "Search title…",
//       "Search tags: api, auth…",
//       "Search code: docker compose…",
//       "Search language: python…",
//     ],
//     []
//   );

//   /* -------- UI sections -------- */

//   const LibraryView = (
//     <div className="h-full overflow-auto p-4">
//       {libraryItems.length === 0 ? (
//         <div className="rounded-xl border p-4 text-sm text-muted-foreground">
//           No snippets found.
//         </div>
//       ) : (
//         <div className="no-visible-scrollbar">
//           <HoverEffect items={libraryItems} />
//         </div>
//       )}
//     </div>
//   );

//   const PreviewView = (
//     <div className="h-full overflow-auto p-4">
//       {!active ? (
//         <div className="rounded-xl border p-4 text-sm text-muted-foreground">
//           Select a snippet in Library tab.
//         </div>
//       ) : !isEditing ? (
//         <div className="grid gap-3">
//           <div className="flex flex-wrap items-center justify-between gap-2">
//             <div>
//               <div className="text-xl font-semibold">{active.title}</div>
//               <div className="text-xs text-muted-foreground">
//                 {active.language} • {nf(active.folder) || "Unfiled"} •{" "}
//                 {(active.tags ?? []).join(", ") || "no tags"}
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={copyActive}
//                 className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
//               >
//                 Copy
//               </button>
//               <button
//                 type="button"
//                 onClick={() => togglePinned(active.id)}
//                 className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
//               >
//                 {active.pinned ? "Unpin" : "Pin"}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => toggleStarred(active.id)}
//                 className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
//               >
//                 {active.starred ? "Unstar" : "Star"}
//               </button>
//               <button
//                 type="button"
//                 onClick={startEdit}
//                 className="rounded-lg border px-3 py-1 text-sm hover:bg-muted/60"
//               >
//                 Edit
//               </button>
//             </div>
//           </div>

//           <CodeEditor
//             code={active.code}
//             language={active.language}
//             onChange={() => {}}
//             readOnly
//             height={560}
//           />
//         </div>
//       ) : (
//         <div className="grid gap-2">
//           <input
//             value={eTitle}
//             onChange={(e) => setETitle(e.target.value)}
//             className="rounded-lg border px-3 py-2"
//             placeholder="Title"
//           />

//           <div className="grid gap-2 md:grid-cols-2">
//             <input
//               value={eFolder}
//               onChange={(e) => setEFolder(e.target.value)}
//               className="rounded-lg border px-3 py-2"
//               placeholder="Folder"
//             />
//             <input
//               value={eTags}
//               onChange={(e) => setETags(e.target.value)}
//               className="rounded-lg border px-3 py-2"
//               placeholder="Tags (comma separated)"
//             />
//           </div>

//           <select
//             value={eLang}
//             onChange={(e) => setELang(e.target.value as Lang)}
//             className="w-fit rounded-lg border px-3 py-2"
//           >
//             {LANGS.map((l) => (
//               <option key={l} value={l}>
//                 {l}
//               </option>
//             ))}
//           </select>

//           <CodeEditor code={eCode} language={eLang} onChange={setECode} height={560} />

//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={() => update(false)}
//               className="rounded-lg bg-black px-4 py-2 text-white"
//             >
//               Update
//             </button>
//             <button
//               type="button"
//               onClick={() => setIsEditing(false)}
//               className="rounded-lg border px-4 py-2"
//             >
//               Cancel
//             </button>
//           </div>

//           <div className="text-xs text-muted-foreground">
//             Auto-save after 1.5s while typing
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   const NewView = (
//     <div className="h-full overflow-auto p-4">
//       <div className="grid gap-3 rounded-2xl border p-4">
//         <div className="text-lg font-semibold">Create New Snippet</div>

//         <input
//           value={newTitle}
//           onChange={(e) => setNewTitle(e.target.value)}
//           placeholder="Title..."
//           className="rounded-lg border px-3 py-2"
//         />

//         <div className="grid gap-2 md:grid-cols-2">
//           <input
//             value={newFolder}
//             onChange={(e) => setNewFolder(e.target.value)}
//             placeholder="Folder"
//             className="rounded-lg border px-3 py-2"
//           />
//           <input
//             value={newTags}
//             onChange={(e) => setNewTags(e.target.value)}
//             placeholder="tags: api, auth"
//             className="rounded-lg border px-3 py-2"
//           />
//         </div>

//         <select
//           value={newLang}
//           onChange={(e) => setNewLang(e.target.value as Lang)}
//           className="w-fit rounded-lg border px-3 py-2"
//         >
//           {LANGS.map((l) => (
//             <option key={l} value={l}>
//               {l}
//             </option>
//           ))}
//         </select>

//         <CodeEditor code={newCode} language={newLang} onChange={setNewCode} height={560} />

//         <button
//           type="button"
//           onClick={create}
//           className="w-fit rounded-lg bg-black px-4 py-2 text-white"
//         >
//           Save
//         </button>
//       </div>
//     </div>
//   );

//   const tabs = [
//     { title: "Library", value: "library", content: LibraryView },
//     { title: "Preview", value: "preview", content: PreviewView },
//     { title: "New", value: "new", content: NewView },
//   ];

//   return (
//     <div className="mx-auto h-[calc(100vh-80px)] w-full max-w-7xl overflow-hidden p-6">
//       {/* Header */}
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <div className="text-2xl font-semibold">🗄️ Code Vault</div>
//           <div className="text-xs text-muted-foreground">
//             Aceternity UI • Animated Tabs + Hover Cards
//           </div>
//         </div>

//         {/* ✅ Aceternity search input */}
//         <div className="w-full max-w-[520px]">
//           <PlaceholdersAndVanishInput
//             placeholders={searchPlaceholders}
//             onChange={(e) => setQ(e.target.value)}
//             onSubmit={(e) => {
//               e.preventDefault();
//               // optional: submit မှာ toast/show လုပ်ချင်ရင်
//               // toast("Searching…");
//             }}
//           />
//         </div>
//       </div>

//       {/* ✅ Animated Tabs */}
//       <div className="h-full overflow-hidden rounded-2xl border">
//         <Tabs
//           tabs={tabs}
//           containerClassName="p-2"
//           tabClassName="text-sm"
//           activeTabClassName="text-sm"
//           contentClassName="mt-2 rounded-2xl"
//         />
//       </div>
//     </div>
//   );
// }






