"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { CodeNote } from "@/types/code-note";

export default function NoteList({
  notes,
  selectedId,
  onSelect,
  onNew,
  onDelete,
}: {
  notes: CodeNote[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}) {
  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="font-semibold">Saved Notes</div>
        <Button size="sm" variant="secondary" onClick={onNew}>
          + New
        </Button>
      </div>

      <ScrollArea className="h-[420px] pr-3">
        <div className="space-y-2">
          {notes.length === 0 ? (
            <div className="text-sm text-muted-foreground">No notes yet.</div>
          ) : (
            notes.map((n) => (
              <button
                key={n.id}
                onClick={() => onSelect(n.id)}
                className={[
                  "w-full text-left rounded-xl border p-3 hover:bg-muted/40 transition",
                  selectedId === n.id ? "border-foreground" : "border-border",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium truncate">{n.title || "(No title)"}</div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(n.updatedAt).toLocaleString()}
                  </span>
                </div>

                <div className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  {n.contentMd.replace(/```[\s\S]*?```/g, "[code]")}
                </div>

                <div className="mt-2 flex justify-end">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onDelete(n.id);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </button>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
