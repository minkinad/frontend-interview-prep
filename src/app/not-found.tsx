import Link from "next/link";
import { PageShell } from "@/shared/components/layout/page-shell";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { LocalizedText } from "@/shared/i18n/localized-text";

export default function NotFound() {
  return (
    <PageShell className="flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle><LocalizedText en="Route not found" ru="Маршрут не найден" /></CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            <LocalizedText en="The page was not generated during static export or the URL is invalid." ru="Страница не была сгенерирована при статическом экспорте или URL некорректный." />
          </p>
          <Button asChild>
            <Link href="/"><LocalizedText en="Return home" ru="Вернуться на главную" /></Link>
          </Button>
        </CardContent>
      </Card>
    </PageShell>
  );
}
