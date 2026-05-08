"use client";

import * as React from "react";
import { Progress } from "@/shared/components/ui/progress";

export function ReadingProgress() {
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      const nextValue = total <= 0 ? 0 : Math.round((scrollTop / total) * 100);
      setValue(nextValue);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-[73px] z-30">
      <Progress value={value} className="h-1 rounded-none bg-transparent [&>div]:rounded-none" />
    </div>
  );
}
