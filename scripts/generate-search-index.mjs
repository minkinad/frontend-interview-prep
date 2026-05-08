import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const contentRoot = path.join(root, "content");
const outputDir = path.join(root, "public", "generated");
const outputPath = path.join(outputDir, "search-index.json");

const directories = await fs.readdir(contentRoot, { withFileTypes: true });

const items = [];

for (const directory of directories) {
  if (!directory.isDirectory()) {
    continue;
  }

  const category = directory.name;
  const categoryPath = path.join(contentRoot, category);
  const entries = await fs.readdir(categoryPath, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".mdx")) {
      continue;
    }

    const slug = entry.name.replace(/\.mdx$/, "");
    const fullPath = path.join(categoryPath, entry.name);
    const source = await fs.readFile(fullPath, "utf-8");
    const { data } = matter(source);

    items.push({
      slug,
      category,
      title: data.title,
      difficulty: data.difficulty,
      tags: data.tags,
      url: `/topics/${category}/${slug}`,
      questionText: data.question,
      answer: data.answer,
      relatedTopics: data.relatedTopics,
    });
  }
}

items.sort((left, right) => left.title.localeCompare(right.title));

await fs.mkdir(outputDir, { recursive: true });
await fs.writeFile(outputPath, JSON.stringify(items));

console.log(`Generated search index: ${path.relative(root, outputPath)}`);
