import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { getCategoryStats } from "@/shared/content/loader";
import { LocalizedText } from "@/shared/i18n/localized-text";

export const metadata = {
  title: "Topics",
  description: "Interview topics organized by frontend discipline.",
};

export default async function TopicsPage() {
  const categories = await getCategoryStats();

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: <LocalizedText en="Home" ru="Главная" /> }, { label: <LocalizedText en="Topics" ru="Темы" /> }]} />
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl"><LocalizedText en="Topics" ru="Темы" /></h1>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          <LocalizedText en="A structured question bank across JavaScript, React, TypeScript, browser internals, system design, and machine coding." ru="Структурированный банк вопросов по JavaScript, React, TypeScript, внутренностям браузера, системному дизайну и machine coding." />
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Card key={category.category} className="flex h-full flex-col transition-colors hover:border-primary/40">
            <CardHeader>
              <CardTitle><LocalizedText en={category.title} ru={category.titleRu} /></CardTitle>
              <CardDescription><LocalizedText en={category.description} ru={category.descriptionRu} /></CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-4">
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><LocalizedText en={`${category.count} total questions`} ru={`Всего вопросов: ${category.count}`} /></p>
                <p><LocalizedText en={`${category.seniorCount} senior-level prompts`} ru={`Senior-вопросов: ${category.seniorCount}`} /></p>
              </div>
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
    </PageShell>
  );
}
