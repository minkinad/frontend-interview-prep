import { DifficultyBadge } from "@/entities/question/ui/difficulty-badge";
import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { LocalizedText } from "@/shared/i18n/localized-text";
import type { QuestionDetail } from "@/shared/types/content";

export function ArticleSidebar({ question }: { question: QuestionDetail }) {
  return (
    <div className="space-y-4 lg:sticky lg:top-28">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            <LocalizedText en="Snapshot" ru="Сводка" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <div className="flex flex-wrap gap-2">
            <DifficultyBadge difficulty={question.difficulty} />
            <Badge variant="outline">
              <LocalizedText en={question.readingTimeText} ru={`${question.readingTimeMinutes} мин чтения`} />
            </Badge>
          </div>
          <p>{question.answer}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            <LocalizedText en="Related Topics" ru="Связанные темы" />
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {question.relatedTopics.map((topic) => (
            <Badge key={topic} variant="outline">
              {topic}
            </Badge>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            <LocalizedText en="Common Mistakes" ru="Частые ошибки" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          {question.commonMistakes.map((mistake) => (
            <p key={mistake}>{mistake}</p>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
