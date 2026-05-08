"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Progress } from "@/shared/components/ui/progress";
import { useProgressStore } from "@/features/progress/model/progress-store";
import { useLanguage } from "@/shared/i18n/language-provider";

export function ProgressSummary({ totalQuestions }: { totalQuestions: number }) {
  const questionProgress = useProgressStore((state) => state.questionProgress);
  const { language } = useLanguage();

  const stats = useMemo(() => {
    const records = Object.values(questionProgress);
    const visited = records.filter((record) => record.visits > 0).length;
    const revealed = records.filter((record) => record.revealed).length;
    const averageRating = records.length
      ? (records.reduce((sum, record) => sum + (record.rating ?? 0), 0) / records.length).toFixed(1)
      : "0.0";

    return {
      visited,
      revealed,
      averageRating,
      coverage: totalQuestions ? Math.round((visited / totalQuestions) * 100) : 0,
    };
  }, [questionProgress, totalQuestions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{language === "ru" ? "Прогресс" : "Progress Tracking"}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>{language === "ru" ? "Покрытие" : "Coverage"}</span>
            <span>{stats.coverage}%</span>
          </div>
          <Progress value={stats.coverage} />
        </div>
        <div className="grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold text-foreground">{stats.visited}</p>
            <p className="text-muted-foreground">{language === "ru" ? "Просмотрено вопросов" : "Questions visited"}</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-foreground">{stats.revealed}</p>
            <p className="text-muted-foreground">{language === "ru" ? "Открыто ответов" : "Answers revealed"}</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-foreground">{stats.averageRating}</p>
            <p className="text-muted-foreground">{language === "ru" ? "Средняя самооценка" : "Average self-rating"}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
