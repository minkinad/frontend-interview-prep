import type { TopicCategory } from "@/shared/types/content";

export const topicMeta: Record<
  TopicCategory,
  {
    title: string;
    description: string;
    short: string;
  }
> = {
  javascript: {
    title: "JavaScript",
    description: "Runtime model, async orchestration, memory behavior, and language fundamentals.",
    short: "Runtime and language mechanics",
  },
  react: {
    title: "React",
    description: "Rendering pipeline, hooks, reconciliation, concurrency, hydration, and Suspense.",
    short: "Modern React internals and patterns",
  },
  typescript: {
    title: "TypeScript",
    description: "Type modeling, inference, generics, utility types, and safe component contracts.",
    short: "Type system for scalable UI codebases",
  },
  "browser-apis": {
    title: "Browser APIs",
    description: "DOM, events, storage, networking, and lifecycle primitives available in the browser.",
    short: "Platform APIs beyond framework abstractions",
  },
  performance: {
    title: "Performance",
    description: "Rendering cost, network optimization, bundle strategy, and performance diagnostics.",
    short: "Measurement and optimization discipline",
  },
  "system-design": {
    title: "System Design",
    description: "Frontend architecture, caching, rendering strategies, resilience, and collaboration boundaries.",
    short: "Large-scale frontend decision making",
  },
  "machine-coding": {
    title: "Machine Coding",
    description: "Time-boxed implementation drills focused on correctness, accessibility, and maintainability.",
    short: "Execution under interview pressure",
  },
  architecture: {
    title: "Architecture",
    description: "Feature boundaries, ownership, design systems, and long-term codebase evolution.",
    short: "Scalable team-facing frontend architecture",
  },
};
