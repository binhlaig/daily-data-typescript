"use client";

import { useEffect, useMemo, useState } from "react";
import type { Note } from "@/types/note";
import { loadNotes, saveNotes, makeId } from "@/lib/notes";
import NoteList from "@/components/note/NoteList";
import NoteEditor from "@/components/note/ NoteEditor";


export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const n = loadNotes().sort((a, b) => b.updatedAt - a.updatedAt);
    setNotes(n);
    setSelectedId(n[0]?.id ?? null);
  }, []);

  const selected = useMemo(
    () => notes.find((n) => n.id === selectedId) ?? null,
    [notes, selectedId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => {
      return (
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
      );
    });
  }, [notes, query]);

  const persist = (next: Note[]) => {
    const sorted = [...next].sort((a, b) => b.updatedAt - a.updatedAt);
    setNotes(sorted);
    saveNotes(sorted);
  };

  const handleSave = (payload: { id?: string; title: string; content: string }) => {
    const now = Date.now();

    // update
    if (payload.id) {
      const next = notes.map((n) =>
        n.id === payload.id
          ? { ...n, title: payload.title, content: payload.content, updatedAt: now }
          : n
      );
      persist(next);
      setSelectedId(payload.id);
      return;
    }

    // create
    const newNote: Note = {
      id: makeId(),
      title: payload.title,
      content: payload.content,
      createdAt: now,
      updatedAt: now,
    };
    const next = [newNote, ...notes];
    persist(next);
    setSelectedId(newNote.id);
  };

  const handleDelete = (id: string) => {
    const next = notes.filter((n) => n.id !== id);
    persist(next);

    if (selectedId === id) {
      setSelectedId(next[0]?.id ?? null);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.h1}>Note App</h1>

        <div style={styles.headerRight}>
          <input
            style={styles.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
          />
          <button
            style={styles.newBtn}
            onClick={() => setSelectedId(null)}
          >
            + New
          </button>
        </div>
      </div>

      <div style={styles.grid}>
        <div>
          <NoteList
            notes={filtered}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
          />
        </div>

        <div>
          <NoteEditor
            selected={selectedId ? selected : null}
            onSave={handleSave}
            onCancelEdit={() => setSelectedId(null)}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },
  h1: { margin: 0, fontSize: 26 },
  headerRight: { display: "flex", gap: 10, alignItems: "center" },
  search: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.15)",
    outline: "none",
    minWidth: 240,
  },
  newBtn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid black",
    background: "black",
    color: "white",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1.5fr",
    gap: 16,
  },
};

