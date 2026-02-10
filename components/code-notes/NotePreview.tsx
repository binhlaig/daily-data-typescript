"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Card } from "@/components/ui/card";

type Props = {
  title?: string;
  contentMd: string;
};

export default function NotePreview({ title, contentMd }: Props) {
  return (
    <div className="space-y-3">
      <div className="text-sm text-muted-foreground">Live Preview (ChatGPT style)</div>

      {/* assistant bubble */}
      <Card className="p-4 bg-muted/40">
        {title ? <div className="font-semibold mb-2">{title}</div> : null}

        <article className="prose prose-zinc dark:prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{
              // chatgpt-like code block styling
              pre: ({ children }) => (
                <pre className="rounded-xl border bg-background p-3 overflow-auto">
                  {children}
                </pre>
              ),
              code: ({ children, className }) => (
                <code className={className ? className : "rounded bg-muted px-1 py-0.5"}>
                  {children}
                </code>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 pl-4 italic opacity-90">
                  {children}
                </blockquote>
              ),
            }}
          >
            {contentMd || "Type something in editor..."}
          </ReactMarkdown>
        </article>
      </Card>
    </div>
  );
}
 