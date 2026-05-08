"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, RotateCcw, Star } from "lucide-react";
import { useProgressStore } from "@/features/progress/model/progress-store";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { topicMeta } from "@/shared/content/topics";
import { useLanguage } from "@/shared/i18n/language-provider";
import type { InterviewQuestion } from "@/shared/types/content";

export function InterviewSession({ questions }: { questions: InterviewQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const markRevealed = useProgressStore((state) => state.markRevealed);
  const rateQuestion = useProgressStore((state) => state.rateQuestion);
  const { language } = useLanguage();

  const activeQuestion = questions[index];

  const progress = useMemo(() => Math.round(((index + 1) / questions.length) * 100), [index, questions.length]);

  function handleReveal() {
    setRevealed(true);
    markRevealed(activeQuestion.slug);
  }

  function handleNext() {
    setRevealed(false);
    setIndex((current) => (current + 1) % questions.length);
  }

  function handleRestart() {
    setIndex(0);
    setRevealed(false);
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {index + 1} / {questions.length} {language === "ru" ? "вопросов" : "questions"} · {progress}% {language === "ru" ? "завершено" : "complete"}
            </p>
            <CardTitle className="max-w-3xl text-xl sm:text-2xl">{activeQuestion.question}</CardTitle>
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span>{language === "ru" ? topicMeta[activeQuestion.category].titleRu : topicMeta[activeQuestion.category].title}</span>
              <span>•</span>
              <span>{activeQuestion.difficulty}</span>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <Button variant="outline" className="w-full sm:w-auto" onClick={handleRestart}>
              <RotateCcw className="size-4" />
              {language === "ru" ? "Сначала" : "Restart"}
            </Button>
            <Button asChild variant="ghost" className="w-full sm:w-auto">
              <Link href={activeQuestion.url}>{language === "ru" ? "Открыть полный материал" : "Open full article"}</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {revealed ? (
            <div className="rounded-2xl border border-border bg-secondary/30 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{language === "ru" ? "Ответ" : "Answer"}</p>
              <p className="mt-3 text-base leading-7 text-foreground/90">{activeQuestion.answer}</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border p-6 text-muted-foreground">
              {language === "ru"
                ? "Сначала проговори решение вслух, потом открой ответ."
                : "Reveal the answer after you articulate your reasoning out loud."}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {!revealed ? (
              <Button className="w-full sm:w-auto" onClick={handleReveal}>
                <Eye className="size-4" />
                {language === "ru" ? "Показать ответ" : "Reveal answer"}
              </Button>
            ) : null}
            <Button variant="outline" className="w-full sm:w-auto" onClick={handleNext}>
              {language === "ru" ? "Следующий вопрос" : "Next question"}
              <ArrowRight className="size-4" />
            </Button>
          </div>

          {revealed ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                {language === "ru"
                  ? "Оцени, насколько уверенно ты смог бы объяснить это на интервью."
                  : "Self-rate how confidently you could explain this in an interview."}
              </p>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <Button key={rating} variant="secondary" onClick={() => rateQuestion(activeQuestion.slug, rating)}>
                    <Star className="size-4" />
                    {rating}
                  </Button>
                ))}
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
