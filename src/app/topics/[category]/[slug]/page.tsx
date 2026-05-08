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
import { LocalizedText } from "@/shared/i18n/localized-text";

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
            { href: "/", label: <LocalizedText en="Home" ru="Главная" /> },
            { href: "/topics", label: <LocalizedText en="Topics" ru="Темы" /> },
            { href: `/topics/${question.category}`, label: <LocalizedText en={topicMeta[question.category].title} ru={topicMeta[question.category].titleRu} /> },
            { label: question.title },
          ]}
        />
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          <article className="min-w-0">
            <div className="space-y-6 border-b border-border pb-8">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><LocalizedText en={topicMeta[question.category].title} ru={topicMeta[question.category].titleRu} /></Badge>
                <DifficultyBadge difficulty={question.difficulty} />
                <Badge variant="outline"><LocalizedText en={question.readingTimeText} ru={`${question.readingTimeMinutes} мин чтения`} /></Badge>
              </div>
              <div className="space-y-4">
                <h1 className="max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl">{question.title}</h1>
                <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{question.question}</p>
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
