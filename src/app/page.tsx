import Link from "next/link";
import { ArrowRight, Layers3, Search, Workflow } from "lucide-react";
import { Hero } from "@/features/home/components/hero";
import { SectionHeading } from "@/features/home/components/section-heading";
import { ProgressSummary } from "@/features/progress/components/progress-summary";
import { QuestionCard } from "@/entities/question/ui/question-card";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { getAllQuestions, getCategoryStats } from "@/shared/content/loader";
import { roadmaps } from "@/shared/content/roadmaps";
import { LocalizedText } from "@/shared/i18n/localized-text";

export default async function HomePage() {
  const [questions, categoryStats] = await Promise.all([getAllQuestions(), getCategoryStats()]);

  const featuredQuestions = questions.slice(0, 6);
  const systemDesignQuestions = questions.filter((question) => question.category === "system-design").slice(0, 3);

  return (
    <PageShell className="space-y-14 sm:space-y-20">
      <Hero />

      <section className="space-y-8">
        <SectionHeading
          eyebrow={<LocalizedText en="Roadmaps" ru="Роадмапы" />}
          title={<LocalizedText en="Deliberate preparation paths for each level" ru="Осмысленные траектории подготовки для каждого уровня" />}
          description={<LocalizedText en="The platform is organized around realistic hiring bars, not lecture sequences." ru="Платформа организована вокруг реальных hiring bar, а не вокруг лекционных последовательностей." />}
        />
        <div className="grid gap-4 lg:grid-cols-4">
          {roadmaps.map((roadmap) => (
            <Card key={roadmap.slug} className="flex h-full flex-col">
              <CardHeader>
                <CardTitle><LocalizedText en={roadmap.title} ru={roadmap.titleRu} /></CardTitle>
                <CardDescription><LocalizedText en={roadmap.summary} ru={roadmap.summaryRu} /></CardDescription>
              </CardHeader>
              <CardContent className="mt-auto space-y-4">
                <p className="text-sm text-muted-foreground"><LocalizedText en={roadmap.timeToComplete} ru={roadmap.timeToCompleteRu} /></p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/roadmaps/${roadmap.slug}`}>
                    <LocalizedText en="Open roadmap" ru="Открыть роадмап" />
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow={<LocalizedText en="Featured Topics" ru="Ключевые темы" />}
            title={<LocalizedText en="Built around modern frontend interview surfaces" ru="Собрано вокруг актуальных frontend-интервью тем" />}
            description={<LocalizedText en="From event loop and Suspense to caching strategies and optimistic UI." ru="От event loop и Suspense до caching strategies и optimistic UI." />}
          />
          <div className="grid gap-4 md:grid-cols-2">
            {categoryStats.slice(0, 6).map((category) => (
              <Card key={category.category} className="flex h-full flex-col transition-colors hover:border-primary/40">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-lg">
                    <LocalizedText en={category.title} ru={category.titleRu} />
                    <span className="font-mono text-sm text-primary">{category.count}</span>
                  </CardTitle>
                  <CardDescription><LocalizedText en={category.description} ru={category.descriptionRu} /></CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/topics/${category.category}`}>
                      <LocalizedText en="Open topics" ru="Открыть темы" />
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <ProgressSummary totalQuestions={questions.length} />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Search className="size-4" />
                <LocalizedText en="Searchable knowledge base" ru="База знаний с поиском" />
              </CardTitle>
              <CardDescription>
                <LocalizedText en="Full-text search across questions, answers, tags, and related topics." ru="Полнотекстовый поиск по вопросам, ответам, тегам и связанным темам." />
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/search"><LocalizedText en="Open search" ru="Открыть поиск" /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow={<LocalizedText en="Popular Questions" ru="Популярные вопросы" />}
          title={<LocalizedText en="High-signal prompts that appear in real interview loops" ru="High-signal вопросы, которые реально встречаются на интервью" />}
          description={<LocalizedText en="Each topic is concise, production-oriented, and built for discussion rather than passive reading." ru="Каждая тема краткая, прикладная и предназначена для обсуждения, а не для пассивного чтения." />}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredQuestions.map((question) => (
            <QuestionCard key={question.url} question={question} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="surface-grid overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
              <Workflow className="size-5 text-primary" />
              <LocalizedText en="Interview Mode" ru="Режим интервью" />
            </CardTitle>
            <CardDescription>
              <LocalizedText en="Prompt-first practice with hidden answers, reveal controls, self-rating, and next-question flow." ru="Практика от вопроса: скрытые ответы, кнопка раскрытия, самооценка и переход к следующему вопросу." />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/interview">
                <LocalizedText en="Start simulation" ru="Начать симуляцию" />
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
              <Layers3 className="size-5 text-primary" />
              <LocalizedText en="System Design Focus" ru="Фокус на системный дизайн" />
            </CardTitle>
            <CardDescription>
              <LocalizedText en="Dashboards, rendering strategies, caching, optimistic updates, state ownership, and microfrontends." ru="Dashboards, стратегии рендера, caching, optimistic updates, ownership состояния и microfrontends." />
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {systemDesignQuestions.map((question) => (
              <Link key={question.url} href={question.url} className="block rounded-xl border border-border p-4 transition-colors hover:border-primary/40 hover:bg-accent/40">
                <p className="font-medium">{question.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{question.question}</p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}
