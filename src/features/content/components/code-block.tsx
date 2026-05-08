"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }

  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return extractText(props.children);
  }

  return "";
}

export function CodeBlock({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLPreElement>) {
  const [copied, setCopied] = React.useState(false);
  const code = React.useMemo(() => extractText(children).trim(), [children]);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="group relative mt-6 overflow-hidden rounded-2xl border border-border bg-[#0b1220]">
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 text-xs text-slate-300">
        <span className="font-mono uppercase tracking-[0.2em] text-slate-400">Code</span>
        <Button size="sm" variant="ghost" className="h-8 text-slate-300 hover:bg-white/8 hover:text-white" onClick={handleCopy}>
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className={cn("overflow-x-auto p-4 text-sm leading-6", className)} {...props}>
        {children}
      </pre>
    </div>
  );
}
