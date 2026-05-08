import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { SearchPanel } from "@/features/search/components/search-panel";
import { PageShell } from "@/shared/components/layout/page-shell";
import { getSearchIndex } from "@/shared/content/loader";

export const metadata = {
  title: "Search",
  description: "Full-text search across frontend interview questions and answers.",
};

export default async function SearchPage() {
  const items = await getSearchIndex();

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Search" }]} />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Search</h1>
        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
          Full-text search across prompts, answers, tags, and related topics. Static export compatible, zero server runtime.
        </p>
      </div>
      <SearchPanel items={items} />
    </PageShell>
  );
}
