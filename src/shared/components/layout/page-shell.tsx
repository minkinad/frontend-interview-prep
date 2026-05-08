import { cn } from "@/shared/lib/utils";

export function PageShell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16", className)}>{children}</div>;
}
