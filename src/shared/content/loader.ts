import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import readingTime from "reading-time";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { getMDXComponents } from "@/shared/content/mdx-components";
import { questionFrontmatterSchema, topicCategorySchema } from "@/shared/content/schema";
import { topicMeta } from "@/shared/content/topics";
import type { Frontmatter, InterviewPrompt, QuestionSummary, TopicCategory } from "@/shared/types/content";

const contentRoot = path.join(process.cwd(), "content");

type QuestionCompileResult = {
  content: React.ReactNode;
  frontmatter: Frontmatter;
};

async function getContentFiles() {
  const directories = await fs.readdir(contentRoot, { withFileTypes: true });
  const files = await Promise.all(
    directories
      .filter((entry) => entry.isDirectory())
      .map(async (directory) => {
        const category = topicCategorySchema.parse(directory.name);
        const categoryPath = path.join(contentRoot, directory.name);
        const entries = await fs.readdir(categoryPath, { withFileTypes: true });

        return entries
          .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
          .map((entry) => ({
            category,
            slug: entry.name.replace(/\.mdx$/, ""),
            fullPath: path.join(categoryPath, entry.name),
          }));
      }),
  );

  return files.flat();
}

async function readQuestionFile(category: TopicCategory, slug: string) {
  const filePath = path.join(contentRoot, category, `${slug}.mdx`);
  return fs.readFile(filePath, "utf-8");
}

async function compileQuestion(category: TopicCategory, slug: string): Promise<QuestionCompileResult> {
  const source = await readQuestionFile(category, slug);
  const { content, frontmatter } = await compileMDX<Frontmatter>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { properties: { className: ["heading-anchor"] } }],
          rehypeHighlight,
        ],
      },
    },
    components: getMDXComponents(),
  });

  const parsed = questionFrontmatterSchema.parse(frontmatter);
  return { content, frontmatter: parsed };
}

function toQuestionSummary(args: {
  category: TopicCategory;
  slug: string;
  frontmatter: Frontmatter;
  body: string;
}): QuestionSummary {
  const { category, slug, frontmatter, body } = args;
  const stats = readingTime(`${frontmatter.question}\n${frontmatter.answer}\n${body}`);

  return {
    title: frontmatter.title,
    difficulty: frontmatter.difficulty,
    tags: frontmatter.tags,
    question: frontmatter.question,
    answer: frontmatter.answer,
    relatedTopics: frontmatter.relatedTopics,
    category,
    slug,
    url: `/topics/${category}/${slug}`,
    readingTimeText: stats.text,
    readingTimeMinutes: Math.max(1, Math.round(stats.minutes)),
    excerpt: frontmatter.answer,
  };
}

export const getAllQuestions = cache(async () => {
  const files = await getContentFiles();
  const items = await Promise.all(
    files.map(async ({ category, slug, fullPath }) => {
      const source = await fs.readFile(fullPath, "utf-8");
      const { data, content } = matter(source);
      const frontmatter = questionFrontmatterSchema.parse(data);

      return toQuestionSummary({
        category,
        slug,
        frontmatter,
        body: content,
      });
    }),
  );

  return items.sort((left, right) => left.title.localeCompare(right.title));
});

export const getQuestionBySlug = cache(async (category: string, slug: string) => {
  const parsedCategory = topicCategorySchema.parse(category);
  const summary = (await getAllQuestions()).find(
    (question) => question.category === parsedCategory && question.slug === slug,
  );

  if (!summary) {
    return null;
  }

  const compiled = await compileQuestion(parsedCategory, slug);

  return {
    ...summary,
    commonMistakes: compiled.frontmatter.commonMistakes,
    followUpQuestions: compiled.frontmatter.followUpQuestions,
    frontmatter: compiled.frontmatter,
    mdx: compiled.content,
  };
});

export const getQuestionsByCategory = cache(async (category: string) => {
  const parsedCategory = topicCategorySchema.parse(category);
  const questions = await getAllQuestions();
  return questions.filter((question) => question.category === parsedCategory);
});

export async function getCategoryStats() {
  const questions = await getAllQuestions();

  return topicCategorySchema.options.map((category) => {
    const items = questions.filter((question) => question.category === category);
    return {
      category,
      title: topicMeta[category].title,
      titleRu: topicMeta[category].titleRu,
      description: topicMeta[category].description,
      descriptionRu: topicMeta[category].descriptionRu,
      count: items.length,
      seniorCount: items.filter((item) => item.difficulty === "senior").length,
    };
  });
}

export async function getSearchIndex() {
  const questions = await getAllQuestions();

  return questions.map((question) => ({
    slug: question.slug,
    category: question.category,
    title: question.title,
    difficulty: question.difficulty,
    tags: question.tags,
    url: question.url,
    questionText: question.question,
    answer: question.answer,
    relatedTopics: question.relatedTopics,
  }));
}

export async function getInterviewQueue(limit = 12): Promise<InterviewPrompt[]> {
  const questions = await getAllQuestions();
  const systemDesignFirst = [...questions].sort((left, right) => {
    if (left.category === "system-design" && right.category !== "system-design") {
      return -1;
    }

    if (left.category !== "system-design" && right.category === "system-design") {
      return 1;
    }

    return left.title.localeCompare(right.title);
  });

  return systemDesignFirst.slice(0, limit).map((question) => ({
    slug: question.slug,
    url: question.url,
    question: question.question,
    answer: question.answer,
    category: question.category,
    difficulty: question.difficulty,
  }));
}

export function assertCategory(value: string): TopicCategory {
  return topicCategorySchema.parse(value);
}

export function safeParseQuestionMetadata(value: unknown) {
  return z.array(questionFrontmatterSchema).safeParse(value);
}
