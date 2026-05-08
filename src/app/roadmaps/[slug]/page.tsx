import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { getRoadmap, roadmaps } from "@/shared/content/roadmaps";
import { topicMeta } from "@/shared/content/topics";
import { LocalizedText } from "@/shared/i18n/localized-text";

export async function generateStaticParams() {
  return roadmaps.map((roadmap) => ({ slug: roadmap.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);

  if (!roadmap) {
    return {};
  }

  return {
    title: `${roadmap.title} roadmap`,
    description: roadmap.summary,
  };
}

export default async function RoadmapDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);

  if (!roadmap) {
    notFound();
  }

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs
        items={[
          { href: "/", label: <LocalizedText en="Home" ru="Главная" /> },
          { href: "/roadmaps", label: <LocalizedText en="Roadmaps" ru="Роадмапы" /> },
          { label: <LocalizedText en={roadmap.title} ru={roadmap.titleRu} /> },
        ]}
      />
      <section className="space-y-6">
        <div className="space-y-3">
          <Badge variant="accent"><LocalizedText en={roadmap.timeToComplete} ru={roadmap.timeToCompleteRu} /></Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl"><LocalizedText en={roadmap.title} ru={roadmap.titleRu} /></h1>
          <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"><LocalizedText en={roadmap.summary} ru={roadmap.summaryRu} /></p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle><LocalizedText en="Expected signal" ru="Ожидаемый сигнал" /></CardTitle>
            <CardDescription><LocalizedText en={roadmap.audience} ru={roadmap.audienceRu} /></CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground"><LocalizedText en={roadmap.signal} ru={roadmap.signalRu} /></p>
          </CardContent>
        </Card>
      </section>
      <section className="grid gap-5">
        {roadmap.stages.map((stage, index) => (
          <Card key={stage.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="font-mono text-sm text-primary">0{index + 1}</span>
                <LocalizedText en={stage.title} ru={stage.titleRu} />
              </CardTitle>
              <CardDescription><LocalizedText en={stage.description} ru={stage.descriptionRu} /></CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {stage.categories.map((category) => (
                  <Badge key={category} variant="outline">
                    <LocalizedText en={topicMeta[category].title} ru={topicMeta[category].titleRu} />
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {stage.categories.map((category) => (
                  <Button key={category} asChild variant="outline" size="sm">
                    <Link href={`/topics/${category}`}>
                      <LocalizedText en={`Open ${topicMeta[category].title}`} ru={`Открыть ${topicMeta[category].titleRu}`} />
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {stage.objectives.map((objective, objectiveIndex) => (
                  <li key={objective}><LocalizedText en={objective} ru={stage.objectivesRu[objectiveIndex]} /></li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </section>
    </PageShell>
  );
}
