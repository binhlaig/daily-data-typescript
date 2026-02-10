"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function NotePreviewPanel({
  title,
  contentMd,
}: {
  title: string;
  contentMd: string;
}) {
  return (
    <Card className="p-4 space-y-3">
      <div className="font-semibold">Preview</div>
      <Separator />

      <div className="text-lg font-semibold">{title || "Untitled"}</div>

      <article className="prose prose-zinc dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            pre: ({ children }) => (
              <pre className="rounded-xl border bg-muted/30 p-3 overflow-auto">
                {children}
              </pre>
            ),
            code: ({ children, className }) => (
              <code className={className ? className : "rounded bg-muted px-1 py-0.5"}>
                {children}
              </code>
            ),
          }}
        >
          {contentMd || "Write something..."}
        </ReactMarkdown>
      </article>
    </Card>
  );
}
