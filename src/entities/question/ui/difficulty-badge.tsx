import { Badge } from "@/shared/components/ui/badge";
import type { Difficulty } from "@/shared/types/content";

const variantMap: Record<Difficulty, "outline" | "default" | "accent"> = {
  junior: "outline",
  "junior-plus": "default",
  middle: "default",
  senior: "accent",
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return <Badge variant={variantMap[difficulty]}>{difficulty}</Badge>;
}
