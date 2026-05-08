import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { QuestionCard } from "@/entities/question/ui/question-card";
import { PageShell } from "@/shared/components/layout/page-shell";
import { getQuestionsByCategory } from "@/shared/content/loader";
import { topicMeta } from "@/shared/content/topics";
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
          { href: "/", label: "Home" },
          { href: "/topics", label: "Topics" },
          { label: meta.title },
        ]}
      />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">{meta.title}</h1>
        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">{meta.description}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {questions.map((question) => (
          <QuestionCard key={question.url} question={question} />
        ))}
      </div>
    </PageShell>
  );
}
