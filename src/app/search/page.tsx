import { Breadcrumbs } from "@/features/content/components/breadcrumbs";
import { SearchPanel } from "@/features/search/components/search-panel";
import { PageShell } from "@/shared/components/layout/page-shell";
import { getSearchIndex } from "@/shared/content/loader";
import { LocalizedText } from "@/shared/i18n/localized-text";

export const metadata = {
  title: "Search",
  description: "Full-text search across frontend interview questions and answers.",
};

export default async function SearchPage() {
  const items = await getSearchIndex();

  return (
    <PageShell className="space-y-10">
      <Breadcrumbs items={[{ href: "/", label: <LocalizedText en="Home" ru="Главная" /> }, { label: <LocalizedText en="Search" ru="Поиск" /> }]} />
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight"><LocalizedText en="Search" ru="Поиск" /></h1>
        <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
          <LocalizedText en="Full-text search across prompts, answers, tags, and related topics. Static export compatible, zero server runtime." ru="Полнотекстовый поиск по вопросам, ответам, тегам и связанным темам. Совместимо со статическим экспортом, без серверного рантайма." />
        </p>
      </div>
      <SearchPanel items={items} />
    </PageShell>
  );
}
