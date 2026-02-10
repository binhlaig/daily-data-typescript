

"use client";

import { useEffect, useRef } from "react";
import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import bash from "highlight.js/lib/languages/bash";
import json from "highlight.js/lib/languages/json";
import "highlight.js/styles/github-dark.css";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy } from "lucide-react";
import toast from "react-hot-toast";

hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("python", python);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("json", json);

type Props = {
  code: string;
  language: string;
  onChange: (v: string) => void;
  readOnly?: boolean;
};

export default function CodeEditor({
  code,
  language,
  onChange,
  readOnly = false,
}: Props) {
  const codeRef = useRef<HTMLElement>(null);

  // highlight only this block
  useEffect(() => {
    if (!codeRef.current) return;

    try {
      hljs.highlightElement(codeRef.current);
    } catch (e) {
      console.warn("highlight error", e);
    }
  }, [code, language]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied 📋");
    } catch {
      toast.error("Copy failed");
    }
  };

  return (
    <Card className="relative overflow-hidden rounded-xl border bg-[#0d1117]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
        <Badge variant="secondary" className="text-xs">
          {language}
        </Badge>

        <Button
          size="icon"
          variant="ghost"
          onClick={copy}
          className="h-7 w-7 text-zinc-300 hover:text-white"
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>

      {/* Editor */}
      <div className="relative font-mono text-sm">
        {/* textarea (input layer) */}
        {!readOnly && (
          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Write your code here..."
            spellCheck={false}
            className="absolute inset-0 z-10 h-full w-full resize-none bg-transparent p-3 text-transparent caret-white outline-none"
          />
        )}

        {/* highlighted output */}
        <pre className="m-0 overflow-auto p-3">
          <code
            ref={codeRef}
            className={`language-${language} block whitespace-pre`}
          >
            {code || "// start typing..."}
          </code>
        </pre>
      </div>
    </Card>
  );
}

