import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { roadmaps } from "@/shared/content/roadmaps";

export const metadata = {
  title: "Roadmaps",
  description: "Role-based frontend interview preparation roadmaps.",
};

export default function RoadmapsPage() {
  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Roadmaps" }]} />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Roadmaps</h1>
        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
          Focused preparation tracks aligned with the signal expected from junior to senior frontend interviews.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {roadmaps.map((roadmap) => (
          <Card key={roadmap.slug} className="flex h-full flex-col transition-colors hover:border-primary/40">
            <CardHeader>
              <CardTitle>{roadmap.title}</CardTitle>
              <CardDescription>{roadmap.audience}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-4">
              <p className="text-sm text-muted-foreground">{roadmap.summary}</p>
              <div className="space-y-3">
                {roadmap.stages.map((stage) => (
                  <div key={stage.title} className="rounded-xl border border-border bg-secondary/20 p-4">
                    <p className="font-medium">{stage.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{stage.description}</p>
                  </div>
                ))}
              </div>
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
    </PageShell>
  );
}
