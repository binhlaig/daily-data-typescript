import { CodeNote } from "@/types/code-note";

const KEY = "code_notes_v1";

export function loadNotes(): CodeNote[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveNotes(notes: CodeNote[]) {
  localStorage.setItem(KEY, JSON.stringify(notes));
}

export function uid() {
  return crypto.randomUUID();
}
