import type { MetadataRoute } from "next";
import { getAllQuestions } from "@/shared/content/loader";
import { roadmaps } from "@/shared/content/roadmaps";
import { siteConfig } from "@/shared/config/site";
import { topicCategories } from "@/shared/types/content";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const questions = await getAllQuestions();
  const pages = ["", "/roadmaps", "/topics", "/interview", "/search"];

  return [
    ...pages.map((route) => ({
      url: `${siteConfig.url}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...roadmaps.map((roadmap) => ({
      url: `${siteConfig.url}/roadmaps/${roadmap.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...topicCategories.map((category) => ({
      url: `${siteConfig.url}/topics/${category}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...questions.map((question) => ({
      url: `${siteConfig.url}${question.url}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
