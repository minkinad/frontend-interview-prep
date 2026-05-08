import type { Difficulty, TopicCategory } from "@/shared/types/content";

type RoadmapStage = {
  title: string;
  titleRu: string;
  description: string;
  descriptionRu: string;
  objectives: string[];
  objectivesRu: string[];
  categories: TopicCategory[];
};

export type Roadmap = {
  slug: Difficulty;
  title: string;
  titleRu: string;
  audience: string;
  audienceRu: string;
  timeToComplete: string;
  timeToCompleteRu: string;
  summary: string;
  summaryRu: string;
  signal: string;
  signalRu: string;
  stages: RoadmapStage[];
};

export const roadmaps: Roadmap[] = [
  {
    slug: "junior",
    title: "Junior",
    titleRu: "Junior",
    audience: "Engineers preparing for internship and first full-time frontend interviews.",
    audienceRu: "Инженеры, готовящиеся к стажировкам и первым full-time frontend-собеседованиям.",
    timeToComplete: "4-6 weeks",
    timeToCompleteRu: "4-6 недель",
    summary:
      "Build fluency in JavaScript fundamentals, DOM, React basics, and debugging workflow.",
    summaryRu:
      "Прокачать базу по JavaScript, DOM, основам React и рабочему процессу отладки.",
    signal:
      "You can explain runtime basics, build small UI flows, and reason about tradeoffs aloud.",
    signalRu:
      "Ты можешь объяснить основы рантайма, собрать небольшой UI-флоу и вслух проговорить trade-off'ы.",
    stages: [
      {
        title: "Core Runtime",
        titleRu: "Базовый рантайм",
        description: "Lock down event loop, scopes, closures, promises, and browser execution flow.",
        descriptionRu: "Закрыть event loop, scope, closures, promises и поток выполнения в браузере.",
        objectives: [
          "Trace macrotasks vs microtasks without hand-waving",
          "Explain closure lifecycle and accidental retention",
          "Debug async code with confidence",
        ],
        objectivesRu: [
          "Уверенно объяснять разницу между macrotasks и microtasks",
          "Объяснять жизненный цикл closure и случайное удержание памяти",
          "Уверенно отлаживать асинхронный код",
        ],
        categories: ["javascript", "browser-apis"],
      },
      {
        title: "React Fundamentals",
        titleRu: "Основы React",
        description: "Focus on rendering model, state updates, effects, and composition.",
        descriptionRu: "Сфокусироваться на модели рендера, обновлениях state, эффектах и композиции.",
        objectives: [
          "Explain what triggers re-render",
          "Avoid stale closures and effect misuse",
          "Build accessible interactive components",
        ],
        objectivesRu: [
          "Объяснять, что именно триггерит re-render",
          "Избегать stale closures и неправильного использования эффектов",
          "Собирать доступные интерактивные компоненты",
        ],
        categories: ["react"],
      },
      {
        title: "Typed UI",
        titleRu: "Типизированный UI",
        description: "Add TypeScript fundamentals and machine coding reps.",
        descriptionRu: "Добавить основы TypeScript и практику machine coding.",
        objectives: [
          "Use utility types without cargo culting",
          "Model component props with unions",
          "Implement forms and lists under time pressure",
        ],
        objectivesRu: [
          "Использовать utility types осознанно, а не по шаблону",
          "Моделировать props компонентов через unions",
          "Реализовывать формы и списки в условиях ограничения по времени",
        ],
        categories: ["typescript", "machine-coding"],
      },
    ],
  },
  {
    slug: "junior-plus",
    title: "Junior+",
    titleRu: "Junior+",
    audience: "Engineers targeting strong product teams with higher signal expectations.",
    audienceRu: "Инженеры, нацеленные на сильные продуктовые команды с более высокой планкой сигнала.",
    timeToComplete: "6-8 weeks",
    timeToCompleteRu: "6-8 недель",
    summary:
      "Expand into performance, rendering internals, and stronger typing discipline.",
    summaryRu:
      "Углубиться в performance, внутренности рендера и более строгую дисциплину типизации.",
    signal:
      "You can defend implementation choices, spot bottlenecks, and discuss maintainability.",
    signalRu:
      "Ты можешь защищать инженерные решения, находить bottleneck'и и обсуждать поддерживаемость.",
    stages: [
      {
        title: "Rendering and Performance",
        titleRu: "Рендеринг и производительность",
        description: "Understand reconciliation, memoization, hydration, and measurement.",
        descriptionRu: "Понять reconciliation, memoization, hydration и измерение производительности.",
        objectives: [
          "Know when memoization helps and when it just adds entropy",
          "Diagnose rendering bottlenecks with profiler language",
          "Distinguish SSR, CSR, SSG, and hydration constraints",
        ],
        objectivesRu: [
          "Понимать, когда memoization помогает, а когда только добавляет сложность",
          "Диагностировать bottleneck'и рендера языком profiler'а",
          "Различать ограничения SSR, CSR, SSG и hydration",
        ],
        categories: ["react", "performance"],
      },
      {
        title: "Typed APIs",
        titleRu: "Типизированные API",
        description: "Use generics, inference, mapped types, and safe state modeling.",
        descriptionRu: "Использовать generics, inference, mapped types и безопасное моделирование state.",
        objectives: [
          "Design reusable hooks with typed boundaries",
          "Avoid `any` leaks in component contracts",
          "Represent API states with discriminated unions",
        ],
        objectivesRu: [
          "Проектировать переиспользуемые хуки с типизированными границами",
          "Избегать утечек `any` в контрактах компонентов",
          "Представлять состояния API через discriminated unions",
        ],
        categories: ["typescript", "architecture"],
      },
    ],
  },
  {
    slug: "middle",
    title: "Middle",
    titleRu: "Middle",
    audience: "Engineers preparing for ownership-heavy frontend roles in product teams.",
    audienceRu: "Инженеры, готовящиеся к frontend-ролям с высокой ответственностью в продуктовых командах.",
    timeToComplete: "8-10 weeks",
    timeToCompleteRu: "8-10 недель",
    summary:
      "Train for deep discussion on rendering, caching, state management, and scalable UI architecture.",
    summaryRu:
      "Тренироваться к глубокому обсуждению рендера, кеширования, state management и масштабируемой UI-архитектуры.",
    signal:
      "You can reason about product constraints, data flow, observability, and incremental evolution.",
    signalRu:
      "Ты можешь рассуждать об ограничениях продукта, data flow, observability и постепенной эволюции системы.",
    stages: [
      {
        title: "Advanced React",
        titleRu: "Продвинутый React",
        description: "Dive into hooks internals, Suspense, server components, and performance budgets.",
        descriptionRu: "Погрузиться во внутренности хуков, Suspense, server components и performance budgets.",
        objectives: [
          "Explain React scheduling and render phases",
          "Choose between client and server rendering strategies",
          "Use Suspense intentionally around data and code boundaries",
        ],
        objectivesRu: [
          "Объяснять scheduling React и фазы рендера",
          "Выбирать между клиентскими и серверными стратегиями рендера",
          "Использовать Suspense осознанно вокруг data- и code-boundaries",
        ],
        categories: ["react", "performance"],
      },
      {
        title: "System Design",
        titleRu: "Системный дизайн",
        description: "Practice dashboards, optimistic updates, caching, and offline-aware UX.",
        descriptionRu: "Практиковать dashboards, optimistic updates, caching и offline-aware UX.",
        objectives: [
          "Break product surfaces into bounded frontend modules",
          "Discuss consistency vs latency tradeoffs",
          "Choose state placement with explicit reasoning",
        ],
        objectivesRu: [
          "Декомпозировать продуктовые поверхности на bounded frontend-модули",
          "Обсуждать trade-off'ы между consistency и latency",
          "Выбирать размещение state с явным обоснованием",
        ],
        categories: ["system-design", "architecture"],
      },
    ],
  },
  {
    slug: "senior",
    title: "Senior",
    titleRu: "Senior",
    audience: "Senior ICs and leads preparing for architecture and high-signal interviews.",
    audienceRu: "Senior IC и лиды, готовящиеся к архитектурным и high-signal интервью.",
    timeToComplete: "10-12 weeks",
    timeToCompleteRu: "10-12 недель",
    summary:
      "Focus on system design, architecture tradeoffs, platform concerns, and real interview simulation.",
    summaryRu:
      "Сфокусироваться на system design, архитектурных trade-off'ах, платформенных вопросах и реалистичной симуляции интервью.",
    signal:
      "You can decompose ambiguous problems, communicate constraints, and propose operable solutions.",
    signalRu:
      "Ты можешь декомпозировать неоднозначные задачи, озвучивать ограничения и предлагать реализуемые решения.",
    stages: [
      {
        title: "Platform Thinking",
        titleRu: "Платформенное мышление",
        description: "Standardize decision making across caching, design systems, observability, and delivery.",
        descriptionRu: "Стандартизировать принятие решений в кешировании, дизайн-системах, observability и delivery.",
        objectives: [
          "Frame frontend choices as platform decisions",
          "Quantify performance and operability tradeoffs",
          "Plan gradual adoption instead of greenfield fantasy",
        ],
        objectivesRu: [
          "Формулировать frontend-решения как платформенные решения",
          "Оценивать trade-off'ы производительности и operability",
          "Планировать поэтапное внедрение вместо фантазий о greenfield",
        ],
        categories: ["system-design", "architecture", "performance"],
      },
      {
        title: "Interview Simulation",
        titleRu: "Симуляция интервью",
        description: "Drill high-pressure machine coding and ambiguous architecture prompts.",
        descriptionRu: "Тренировать machine coding под давлением и неоднозначные архитектурные задачи.",
        objectives: [
          "Narrate tradeoffs while coding",
          "Prioritize correctness, accessibility, and maintainability",
          "Convert vague prompts into clear milestones",
        ],
        objectivesRu: [
          "Проговаривать trade-off'ы во время кодинга",
          "Ставить в приоритет корректность, доступность и поддерживаемость",
          "Превращать размытые формулировки в ясные этапы работы",
        ],
        categories: ["machine-coding", "system-design", "react"],
      },
    ],
  },
];

export function getRoadmap(slug: string) {
  return roadmaps.find((roadmap) => roadmap.slug === slug);
}
