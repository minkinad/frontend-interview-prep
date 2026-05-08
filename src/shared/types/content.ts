export const difficultyLevels = ["junior", "junior-plus", "middle", "senior"] as const;

export const topicCategories = [
  "javascript",
  "react",
  "typescript",
  "browser-apis",
  "performance",
  "system-design",
  "machine-coding",
  "architecture",
] as const;

export type Difficulty = (typeof difficultyLevels)[number];
export type TopicCategory = (typeof topicCategories)[number];

export type Frontmatter = {
  title: string;
  difficulty: Difficulty;
  tags: string[];
  question: string;
  answer: string;
  followUpQuestions: string[];
  commonMistakes: string[];
  relatedTopics: string[];
};

export type InterviewQuestion = Frontmatter & {
  category: TopicCategory;
  slug: string;
  url: string;
  content: string;
  readingTimeText: string;
  readingTimeMinutes: number;
  excerpt: string;
};
