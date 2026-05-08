import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { getCategoryStats } from "@/shared/content/loader";

export const metadata = {
  title: "Topics",
  description: "Interview topics organized by frontend discipline.",
};

export default async function TopicsPage() {
  const categories = await getCategoryStats();

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Topics" }]} />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Topics</h1>
        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
          A structured question bank across JavaScript, React, TypeScript, browser internals, system design, and machine coding.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Card key={category.category} className="flex h-full flex-col transition-colors hover:border-primary/40">
            <CardHeader>
              <CardTitle>{category.title}</CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-4">
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>{category.count} total questions</p>
                <p>{category.seniorCount} senior-level prompts</p>
              </div>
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
    </PageShell>
  );
}
