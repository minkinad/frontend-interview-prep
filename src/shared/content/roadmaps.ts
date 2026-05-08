import type { Difficulty, TopicCategory } from "@/shared/types/content";

type RoadmapStage = {
  title: string;
  description: string;
  objectives: string[];
  categories: TopicCategory[];
};

export type Roadmap = {
  slug: Difficulty;
  title: string;
  audience: string;
  timeToComplete: string;
  summary: string;
  signal: string;
  stages: RoadmapStage[];
};

export const roadmaps: Roadmap[] = [
  {
    slug: "junior",
    title: "Junior",
    audience: "Engineers preparing for internship and first full-time frontend interviews.",
    timeToComplete: "4-6 weeks",
    summary:
      "Build fluency in JavaScript fundamentals, DOM, React basics, and debugging workflow.",
    signal:
      "You can explain runtime basics, build small UI flows, and reason about tradeoffs aloud.",
    stages: [
      {
        title: "Core Runtime",
        description: "Lock down event loop, scopes, closures, promises, and browser execution flow.",
        objectives: [
          "Trace macrotasks vs microtasks without hand-waving",
          "Explain closure lifecycle and accidental retention",
          "Debug async code with confidence",
        ],
        categories: ["javascript", "browser-apis"],
      },
      {
        title: "React Fundamentals",
        description: "Focus on rendering model, state updates, effects, and composition.",
        objectives: [
          "Explain what triggers re-render",
          "Avoid stale closures and effect misuse",
          "Build accessible interactive components",
        ],
        categories: ["react"],
      },
      {
        title: "Typed UI",
        description: "Add TypeScript fundamentals and machine coding reps.",
        objectives: [
          "Use utility types without cargo culting",
          "Model component props with unions",
          "Implement forms and lists under time pressure",
        ],
        categories: ["typescript", "machine-coding"],
      },
    ],
  },
  {
    slug: "junior-plus",
    title: "Junior+",
    audience: "Engineers targeting strong product teams with higher signal expectations.",
    timeToComplete: "6-8 weeks",
    summary:
      "Expand into performance, rendering internals, and stronger typing discipline.",
    signal:
      "You can defend implementation choices, spot bottlenecks, and discuss maintainability.",
    stages: [
      {
        title: "Rendering and Performance",
        description: "Understand reconciliation, memoization, hydration, and measurement.",
        objectives: [
          "Know when memoization helps and when it just adds entropy",
          "Diagnose rendering bottlenecks with profiler language",
          "Distinguish SSR, CSR, SSG, and hydration constraints",
        ],
        categories: ["react", "performance"],
      },
      {
        title: "Typed APIs",
        description: "Use generics, inference, mapped types, and safe state modeling.",
        objectives: [
          "Design reusable hooks with typed boundaries",
          "Avoid `any` leaks in component contracts",
          "Represent API states with discriminated unions",
        ],
        categories: ["typescript", "architecture"],
      },
    ],
  },
  {
    slug: "middle",
    title: "Middle",
    audience: "Engineers preparing for ownership-heavy frontend roles in product teams.",
    timeToComplete: "8-10 weeks",
    summary:
      "Train for deep discussion on rendering, caching, state management, and scalable UI architecture.",
    signal:
      "You can reason about product constraints, data flow, observability, and incremental evolution.",
    stages: [
      {
        title: "Advanced React",
        description: "Dive into hooks internals, Suspense, server components, and performance budgets.",
        objectives: [
          "Explain React scheduling and render phases",
          "Choose between client and server rendering strategies",
          "Use Suspense intentionally around data and code boundaries",
        ],
        categories: ["react", "performance"],
      },
      {
        title: "System Design",
        description: "Practice dashboards, optimistic updates, caching, and offline-aware UX.",
        objectives: [
          "Break product surfaces into bounded frontend modules",
          "Discuss consistency vs latency tradeoffs",
          "Choose state placement with explicit reasoning",
        ],
        categories: ["system-design", "architecture"],
      },
    ],
  },
  {
    slug: "senior",
    title: "Senior",
    audience: "Senior ICs and leads preparing for architecture and high-signal interviews.",
    timeToComplete: "10-12 weeks",
    summary:
      "Focus on system design, architecture tradeoffs, platform concerns, and real interview simulation.",
    signal:
      "You can decompose ambiguous problems, communicate constraints, and propose operable solutions.",
    stages: [
      {
        title: "Platform Thinking",
        description: "Standardize decision making across caching, design systems, observability, and delivery.",
        objectives: [
          "Frame frontend choices as platform decisions",
          "Quantify performance and operability tradeoffs",
          "Plan gradual adoption instead of greenfield fantasy",
        ],
        categories: ["system-design", "architecture", "performance"],
      },
      {
        title: "Interview Simulation",
        description: "Drill high-pressure machine coding and ambiguous architecture prompts.",
        objectives: [
          "Narrate tradeoffs while coding",
          "Prioritize correctness, accessibility, and maintainability",
          "Convert vague prompts into clear milestones",
        ],
        categories: ["machine-coding", "system-design", "react"],
      },
    ],
  },
];

export function getRoadmap(slug: string) {
  return roadmaps.find((roadmap) => roadmap.slug === slug);
}
