import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { QuestionCard } from "@/entities/question/ui/question-card";
import { PageShell } from "@/shared/components/layout/page-shell";
import { getQuestionsByCategory } from "@/shared/content/loader";
import { topicMeta } from "@/shared/content/topics";
import { LocalizedText } from "@/shared/i18n/localized-text";
import { topicCategories } from "@/shared/types/content";

export async function generateStaticParams() {
  return topicCategories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const meta = topicMeta[category as keyof typeof topicMeta];

  if (!meta) {
    return {};
  }

  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function TopicCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const meta = topicMeta[category as keyof typeof topicMeta];

  if (!meta) {
    notFound();
  }

  const questions = await getQuestionsByCategory(category);

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs
        items={[
          { href: "/", label: <LocalizedText en="Home" ru="Главная" /> },
          { href: "/topics", label: <LocalizedText en="Topics" ru="Темы" /> },
          { label: <LocalizedText en={meta.title} ru={meta.titleRu} /> },
        ]}
      />
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl"><LocalizedText en={meta.title} ru={meta.titleRu} /></h1>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"><LocalizedText en={meta.description} ru={meta.descriptionRu} /></p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {questions.map((question) => (
          <QuestionCard key={question.url} question={question} />
        ))}
      </div>
    </PageShell>
  );
}
