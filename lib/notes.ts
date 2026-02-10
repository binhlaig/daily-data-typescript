import type { Note } from "@/types/note";

const STORAGE_KEY = "notes_v1";

export function loadNotes(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Note[]) : [];
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function makeId() {
  // simple unique id
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
