import { z } from "zod";
import { difficultyLevels, topicCategories } from "@/shared/types/content";

export const questionFrontmatterSchema = z.object({
  title: z.string().min(3),
  difficulty: z.enum(difficultyLevels),
  tags: z.array(z.string()).min(1),
  question: z.string().min(12),
  answer: z.string().min(24),
  followUpQuestions: z.array(z.string()).min(1),
  commonMistakes: z.array(z.string()).min(1),
  relatedTopics: z.array(z.string()).min(1),
});

export const topicCategorySchema = z.enum(topicCategories);
