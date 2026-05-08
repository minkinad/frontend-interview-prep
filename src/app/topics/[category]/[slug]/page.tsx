import { notFound } from "next/navigation";
import { ArticleSidebar } from "@/features/content/components/article-sidebar";
import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { ReadingProgress } from "@/features/content/components/reading-progress";
import { QuestionActivity } from "@/features/progress/components/question-activity";
import { DifficultyBadge } from "@/entities/question/ui/difficulty-badge";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Badge } from "@/shared/components/ui/badge";
import { getAllQuestions, getQuestionBySlug } from "@/shared/content/loader";
import { topicMeta } from "@/shared/content/topics";

export async function generateStaticParams() {
  const questions = await getAllQuestions();
  return questions.map((question) => ({
    category: question.category,
    slug: question.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const question = await getQuestionBySlug(category, slug);

  if (!question) {
    return {};
  }

  return {
    title: question.title,
    description: question.answer,
    alternates: {
      canonical: question.url,
    },
  };
}

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const question = await getQuestionBySlug(category, slug);

  if (!question) {
    notFound();
  }

  return (
    <>
      <ReadingProgress />
      <QuestionActivity slug={question.slug} />
      <PageShell className="space-y-10">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/topics", label: "Topics" },
            { href: `/topics/${question.category}`, label: topicMeta[question.category].title },
            { label: question.title },
          ]}
        />
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="space-y-6 border-b border-border pb-8">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{topicMeta[question.category].title}</Badge>
                <DifficultyBadge difficulty={question.difficulty} />
                <Badge variant="outline">{question.readingTimeText}</Badge>
              </div>
              <div className="space-y-4">
                <h1 className="max-w-4xl text-4xl font-semibold tracking-tight">{question.title}</h1>
                <p className="max-w-3xl text-lg leading-8 text-muted-foreground">{question.question}</p>
              </div>
            </div>
            <div className="prose-content mt-8">{question.mdx}</div>
          </article>
          <ArticleSidebar question={question} />
        </section>
      </PageShell>
    </>
  );
}
