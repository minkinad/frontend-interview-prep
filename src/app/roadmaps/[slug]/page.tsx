import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { getRoadmap, roadmaps } from "@/shared/content/roadmaps";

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
          { href: "/", label: "Home" },
          { href: "/roadmaps", label: "Roadmaps" },
          { label: roadmap.title },
        ]}
      />
      <section className="space-y-6">
        <div className="space-y-3">
          <Badge variant="accent">{roadmap.timeToComplete}</Badge>
          <h1 className="text-4xl font-semibold tracking-tight">{roadmap.title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">{roadmap.summary}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Expected signal</CardTitle>
            <CardDescription>{roadmap.audience}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{roadmap.signal}</p>
          </CardContent>
        </Card>
      </section>
      <section className="grid gap-5">
        {roadmap.stages.map((stage, index) => (
          <Card key={stage.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <span className="font-mono text-sm text-primary">0{index + 1}</span>
                {stage.title}
              </CardTitle>
              <CardDescription>{stage.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {stage.categories.map((category) => (
                  <Badge key={category} variant="outline">
                    {category}
                  </Badge>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {stage.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </section>
    </PageShell>
  );
}
