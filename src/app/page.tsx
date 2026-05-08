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

export default async function HomePage() {
  const [questions, categoryStats] = await Promise.all([getAllQuestions(), getCategoryStats()]);

  const featuredQuestions = questions.slice(0, 6);
  const systemDesignQuestions = questions.filter((question) => question.category === "system-design").slice(0, 3);

  return (
    <PageShell className="space-y-20">
      <Hero />

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Roadmaps"
          title="Deliberate preparation paths for each level"
          description="The platform is organized around realistic hiring bars, not lecture sequences."
        />
        <div className="grid gap-4 lg:grid-cols-4">
          {roadmaps.map((roadmap) => (
            <Card key={roadmap.slug} className="flex h-full flex-col">
              <CardHeader>
                <CardTitle>{roadmap.title}</CardTitle>
                <CardDescription>{roadmap.summary}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto space-y-4">
                <p className="text-sm text-muted-foreground">{roadmap.timeToComplete}</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/roadmaps/${roadmap.slug}`}>
                    Open roadmap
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
            eyebrow="Featured Topics"
            title="Built around modern frontend interview surfaces"
            description="From event loop and Suspense to caching strategies and optimistic UI."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {categoryStats.slice(0, 6).map((category) => (
              <Card key={category.category} className="flex h-full flex-col transition-colors hover:border-primary/40">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-lg">
                    {category.title}
                    <span className="font-mono text-sm text-primary">{category.count}</span>
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/topics/${category.category}`}>
                      Open topics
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
                Searchable knowledge base
              </CardTitle>
              <CardDescription>Full-text search across questions, answers, tags, and related topics.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/search">Open search</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Popular Questions"
          title="High-signal prompts that appear in real interview loops"
          description="Each topic is concise, production-oriented, and built for discussion rather than passive reading."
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
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Workflow className="size-5 text-primary" />
              Interview Mode
            </CardTitle>
            <CardDescription>
              Prompt-first practice with hidden answers, reveal controls, self-rating, and next-question flow.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/interview">
                Start simulation
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Layers3 className="size-5 text-primary" />
              System Design Focus
            </CardTitle>
            <CardDescription>
              Dashboards, rendering strategies, caching, optimistic updates, state ownership, and microfrontends.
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
