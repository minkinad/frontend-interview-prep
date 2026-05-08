import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { roadmaps } from "@/shared/content/roadmaps";
import { LocalizedText } from "@/shared/i18n/localized-text";

export const metadata = {
  title: "Roadmaps",
  description: "Role-based frontend interview preparation roadmaps.",
};

export default function RoadmapsPage() {
  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: <LocalizedText en="Home" ru="Главная" /> }, { label: <LocalizedText en="Roadmaps" ru="Роадмапы" /> }]} />
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl"><LocalizedText en="Roadmaps" ru="Роадмапы" /></h1>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          <LocalizedText en="Focused preparation tracks aligned with the signal expected from junior to senior frontend interviews." ru="Сфокусированные треки подготовки, соответствующие ожиданиям от junior до senior frontend-интервью." />
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {roadmaps.map((roadmap) => (
          <Card key={roadmap.slug} className="flex h-full flex-col transition-colors hover:border-primary/40">
            <CardHeader>
              <CardTitle><LocalizedText en={roadmap.title} ru={roadmap.titleRu} /></CardTitle>
              <CardDescription><LocalizedText en={roadmap.audience} ru={roadmap.audienceRu} /></CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-4">
              <p className="text-sm text-muted-foreground"><LocalizedText en={roadmap.summary} ru={roadmap.summaryRu} /></p>
              <div className="space-y-3">
                {roadmap.stages.map((stage) => (
                  <div key={stage.title} className="rounded-xl border border-border bg-secondary/20 p-4">
                    <p className="font-medium"><LocalizedText en={stage.title} ru={stage.titleRu} /></p>
                    <p className="mt-1 text-sm text-muted-foreground"><LocalizedText en={stage.description} ru={stage.descriptionRu} /></p>
                  </div>
                ))}
              </div>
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
    </PageShell>
  );
}
