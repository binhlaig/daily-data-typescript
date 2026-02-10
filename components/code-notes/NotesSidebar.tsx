"use client";

import type { CodeNote } from "@/types/code-note";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function NotesSidebar({
  notes,
  selectedId,
  onSelect,
  onNew,
  query,
  setQuery,
}: {
  notes: CodeNote[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  query: string;
  setQuery: (v: string) => void;
}) {
  return (
    <Card className="p-3 h-[calc(100vh-120px)] flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <div className="font-semibold">Code Notes</div>
        <Button size="sm" onClick={onNew}>+ New</Button>
      </div>

      <div className="mt-3">
        <Input
          placeholder="Search notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <ScrollArea className="mt-3 flex-1 pr-2">
        <div className="space-y-2">
          {notes.map((n) => (
            <button
              key={n.id}
              onClick={() => onSelect(n.id)}
              className={[
                "w-full text-left rounded-xl border p-3 transition hover:bg-muted/40",
                selectedId === n.id ? "border-foreground" : "border-border",
              ].join(" ")}
            >
              <div className="font-medium truncate">{n.title}</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {n.tags.slice(0, 3).map((t) => (
                  <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                ))}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {new Date(n.updatedAt).toLocaleString()}
              </div>
            </button>
          ))}
          {notes.length === 0 && (
            <div className="text-sm text-muted-foreground p-2">No notes yet.</div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
