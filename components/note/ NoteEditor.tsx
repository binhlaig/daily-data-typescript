"use client";

import { useEffect, useMemo, useState } from "react";
import type { Note } from "@/types/note";

type Props = {
  selected?: Note | null;
  onSave: (payload: { id?: string; title: string; content: string }) => void;
  onCancelEdit: () => void;
  onDelete?: (id: string) => void;
};

export default function NoteEditor({ selected, onSave, onCancelEdit, onDelete }: Props) {
  const isEditing = !!selected?.id;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    setTitle(selected?.title ?? "");
    setContent(selected?.content ?? "");
  }, [selected]);

  const canSave = useMemo(() => title.trim().length > 0 || content.trim().length > 0, [title, content]);

  return (
    <div style={styles.card}>
      <div style={styles.rowBetween}>
        <h2 style={styles.h2}>{isEditing ? "Edit Note" : "New Note"}</h2>

        <div style={{ display: "flex", gap: 8 }}>
          {isEditing && onDelete && (
            <button
              style={{ ...styles.btn, ...styles.btnDanger }}
              onClick={() => {
                if (selected?.id) onDelete(selected.id);
              }}
            >
              Delete
            </button>
          )}

          {isEditing && (
            <button style={{ ...styles.btn, ...styles.btnGhost }} onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </div>

      <input
        style={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title..."
      />

      <textarea
        style={styles.textarea}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your note..."
      />

      <div style={styles.rowBetween}>
        <small style={{ opacity: 0.7 }}>
          {isEditing ? "Update your note" : "Create a new note"}
        </small>

        <button
          style={{ ...styles.btn, ...(canSave ? styles.btnPrimary : styles.btnDisabled) }}
          disabled={!canSave}
          onClick={() => onSave({ id: selected?.id, title, content })}
        >
          {isEditing ? "Update" : "Save"}
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    border: "1px solid rgba(0,0,0,0.12)",
    borderRadius: 16,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  rowBetween: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 },
  h2: { margin: 0, fontSize: 18 },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.15)",
    outline: "none",
  },
  textarea: {
    width: "100%",
    minHeight: 220,
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.15)",
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit",
  },
  btn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.15)",
    cursor: "pointer",
    background: "white",
  },
  btnPrimary: {
    background: "black",
    color: "white",
    borderColor: "black",
  },
  btnGhost: {
    background: "transparent",
  },
  btnDanger: {
    background: "#fff5f5",
    borderColor: "#ffb3b3",
    color: "#b00000",
  },
  btnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
};
