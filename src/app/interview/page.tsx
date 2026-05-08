import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { InterviewSession } from "@/features/interview/components/interview-session";
import { PageShell } from "@/shared/components/layout/page-shell";
import { getInterviewQueue } from "@/shared/content/loader";

export const metadata = {
  title: "Interview Mode",
  description: "Question-first simulation mode with hidden answers and self-rating.",
};

export default async function InterviewPage() {
  const questions = await getInterviewQueue();

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Interview Mode" }]} />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Interview Mode</h1>
        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
          Practice like a real screen: read the prompt, think out loud, reveal the answer, rate yourself, move on.
        </p>
      </div>
      <InterviewSession questions={questions} />
    </PageShell>
  );
}
