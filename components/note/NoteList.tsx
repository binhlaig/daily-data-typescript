"use client";

import type { Note } from "@/types/note";

type Props = {
  notes: Note[];
  selectedId?: string | null;
  onSelect: (id: string) => void;
};

export default function NoteList({ notes, selectedId, onSelect }: Props) {
  return (
    <div style={styles.card}>
      <h2 style={styles.h2}>Notes</h2>

      {notes.length === 0 ? (
        <p style={{ margin: 0, opacity: 0.7 }}>No notes yet.</p>
      ) : (
        <div style={styles.list}>
          {notes.map((n) => (
            <button
              key={n.id}
              style={{
                ...styles.item,
                ...(selectedId === n.id ? styles.itemActive : {}),
              }}
              onClick={() => onSelect(n.id)}
            >
              <div style={styles.itemTop}>
                <strong style={styles.title}>{n.title || "(No title)"}</strong>
                <small style={{ opacity: 0.7 }}>{new Date(n.updatedAt).toLocaleString()}</small>
              </div>
              <div style={styles.preview}>{(n.content || "").slice(0, 90)}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    border: "1px solid rgba(0,0,0,0.12)",
    borderRadius: 16,
    padding: 16,
  },
  h2: { margin: "0 0 12px", fontSize: 18 },
  list: { display: "flex", flexDirection: "column", gap: 10 },
  item: {
    textAlign: "left",
    borderRadius: 14,
    border: "1px solid rgba(0,0,0,0.12)",
    padding: 12,
    background: "white",
    cursor: "pointer",
  },
  itemActive: {
    borderColor: "black",
  },
  itemTop: { display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" },
  title: { fontSize: 14 },
  preview: { marginTop: 6, opacity: 0.7, fontSize: 13, lineHeight: 1.35 },
};
