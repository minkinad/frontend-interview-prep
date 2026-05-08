import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { InterviewSession } from "@/features/interview/components/interview-session";
import { PageShell } from "@/shared/components/layout/page-shell";
import { getInterviewQueue } from "@/shared/content/loader";
import { LocalizedText } from "@/shared/i18n/localized-text";

export const metadata = {
  title: "Interview Mode",
  description: "Question-first simulation mode with hidden answers and self-rating.",
};

export default async function InterviewPage() {
  const questions = await getInterviewQueue();

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: <LocalizedText en="Home" ru="Главная" /> }, { label: <LocalizedText en="Interview Mode" ru="Режим интервью" /> }]} />
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl"><LocalizedText en="Interview Mode" ru="Режим интервью" /></h1>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          <LocalizedText en="Practice like a real screen: read the prompt, think out loud, reveal the answer, rate yourself, move on." ru="Практика как на реальном скрине: прочитай вопрос, проговори решение, открой ответ, оцени себя и переходи дальше." />
        </p>
      </div>
      <InterviewSession questions={questions} />
    </PageShell>
  );
}
