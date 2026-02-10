"use client";

import { useEffect, useMemo, useState } from "react";
import type { CodeNote } from "@/types/code-note";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const template = `## What this does
Explain the idea outside code.

## Code
\`\`\`ts
// code here
type User = { id: string; name: string }
\`\`\`

## Notes
- edge cases
- usage
`;

export default function NoteEditorPanel({
  note,
  onSave,
  onDelete,
}: {
  note: CodeNote | null;
  onSave: (payload: { id?: string; title: string; tags: string[]; contentMd: string }) => void;
  onDelete: (id: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [contentMd, setContentMd] = useState(template);

  useEffect(() => {
    if (!note) {
      setTitle("Untitled");
      setTagsText("typescript, backend");
      setContentMd(template);
      return;
    }
    setTitle(note.title);
    setTagsText(note.tags.join(", "));
    setContentMd(note.contentMd);
  }, [note]);

  const tags = useMemo(() => {
    return tagsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }, [tagsText]);

  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="font-semibold">Editor</div>
        <div className="flex gap-2">
          {note?.id ? (
            <Button variant="destructive" size="sm" onClick={() => onDelete(note.id)}>
              Delete
            </Button>
          ) : null}
          <Button
            size="sm"
            onClick={() => onSave({ id: note?.id, title, tags, contentMd })}
          >
            Save
          </Button>
        </div>
      </div>

      <Separator />

      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />

      <div className="space-y-2">
        <div className="text-xs text-muted-foreground">Tags (comma separated)</div>
        <Input
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
          placeholder="typescript, react, docker"
        />
        <div className="flex flex-wrap gap-1">
          {tags.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
          ))}
        </div>
      </div>

      <Textarea
        className="min-h-[420px] font-mono"
        value={contentMd}
        onChange={(e) => setContentMd(e.target.value)}
        placeholder="Write markdown with code blocks..."
      />
    </Card>
  );
}
