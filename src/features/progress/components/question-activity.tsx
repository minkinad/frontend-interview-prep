"use client";

import { useEffect } from "react";
import { useProgressStore } from "@/features/progress/model/progress-store";

export function QuestionActivity({ slug }: { slug: string }) {
  const markVisited = useProgressStore((state) => state.markVisited);

  useEffect(() => {
    markVisited(slug);
  }, [markVisited, slug]);

  return null;
}
