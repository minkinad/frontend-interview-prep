import { DifficultyBadge } from "@/entities/question/ui/difficulty-badge";
import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import type { InterviewQuestion } from "@/shared/types/content";

export function ArticleSidebar({ question }: { question: InterviewQuestion }) {
  return (
    <div className="space-y-4 lg:sticky lg:top-28">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Snapshot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <div className="flex flex-wrap gap-2">
            <DifficultyBadge difficulty={question.difficulty} />
            <Badge variant="outline">{question.readingTimeText}</Badge>
          </div>
          <p>{question.answer}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Related Topics</CardTitle>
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
          <CardTitle className="text-base">Common Mistakes</CardTitle>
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
