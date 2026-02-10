"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import NotePreview from "./NotePreview";

type Props = {
  initial?: { title: string; contentMd: string };
  onSave: (payload: { title: string; contentMd: string }) => void;
};

const starterTemplate = `Explain what this note is about (outside code)...

\`\`\`ts
// Paste your code here
function hello(name: string) {
  return "Hello " + name;
}
\`\`\`

- Add bullets
- Add steps
- Add sample input/output
`;

export default function NoteComposer({ initial, onSave }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [contentMd, setContentMd] = useState(initial?.contentMd ?? starterTemplate);

  const canSave = useMemo(() => {
    return title.trim().length > 0 || contentMd.trim().length > 0;
  }, [title, contentMd]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Left: editor */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="font-semibold">Compose</div>
          <Badge variant="secondary">Markdown + Code blocks</Badge>
        </div>

        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (e.g., NestJS Auth - JWT refresh)"
        />

        <Tabs defaultValue="write" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="write">Write</TabsTrigger>
            <TabsTrigger value="tips">Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="write" className="space-y-3">
            <Textarea
              value={contentMd}
              onChange={(e) => setContentMd(e.target.value)}
              className="min-h-[360px] font-mono"
              placeholder="Write markdown... Use ```ts ... ``` for code"
            />

            <div className="flex items-center justify-end">
              <Button
                disabled={!canSave}
                onClick={() => onSave({ title, contentMd })}
              >
                Save Note
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="tips" className="text-sm text-muted-foreground space-y-2">
            <div>✅ ChatGPT-style code note format:</div>
            <pre className="rounded-xl border bg-muted p-3 overflow-auto text-xs">
{`Explain in text...

\`\`\`ts
// code here
\`\`\`

More explanation after code too.`}
            </pre>
            <div>Highlight auto ဖြစ်ဖို့ language label ထည့်ပါ: <code>ts</code>, <code>js</code>, <code>python</code>, <code>bash</code></div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Right: preview */}
      <NotePreview title={title} contentMd={contentMd} />
    </div>
  );
}
