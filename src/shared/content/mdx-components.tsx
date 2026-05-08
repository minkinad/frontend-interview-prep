import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { CodeBlock } from "@/features/content/components/code-block";
import { cn } from "@/shared/lib/utils";

type LinkProps = ComponentPropsWithoutRef<"a"> & {
  children?: ReactNode;
};

type PreProps = ComponentPropsWithoutRef<"pre"> & {
  children?: ReactNode;
};

type HeadingProps = ComponentPropsWithoutRef<"h2">;

export function getMDXComponents() {
  return {
    a: ({ className, children, ...props }: LinkProps) => (
      <a className={cn("inline-flex items-center gap-1", className)} {...props}>
        {children}
        <ExternalLink className="size-3.5" />
      </a>
    ),
    pre: ({ children, ...props }: PreProps) => <CodeBlock {...props}>{children}</CodeBlock>,
    h2: ({ className, ...props }: HeadingProps) => (
      <h2 className={cn("border-t border-border pt-8", className)} {...props} />
    ),
  };
}
