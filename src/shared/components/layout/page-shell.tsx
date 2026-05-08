import { cn } from "@/shared/lib/utils";

export function PageShell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-16", className)}>{children}</div>;
}
