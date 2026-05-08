import type { ReactNode } from "react";
import { Badge } from "@/shared/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <Badge variant="outline">{eyebrow}</Badge>
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        <p className="text-base leading-7 text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
