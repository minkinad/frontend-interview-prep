import type { TopicCategory } from "@/shared/types/content";

export const topicMeta: Record<
  TopicCategory,
  {
    title: string;
    titleRu: string;
    description: string;
    descriptionRu: string;
    short: string;
    shortRu: string;
  }
> = {
  javascript: {
    title: "JavaScript",
    titleRu: "JavaScript",
    description: "Runtime model, async orchestration, memory behavior, and language fundamentals.",
    descriptionRu: "Модель выполнения, асинхронность, поведение памяти и базовые механики языка.",
    short: "Runtime and language mechanics",
    shortRu: "Механика рантайма и языка",
  },
  react: {
    title: "React",
    titleRu: "React",
    description: "Rendering pipeline, hooks, reconciliation, concurrency, hydration, and Suspense.",
    descriptionRu: "Пайплайн рендера, хуки, reconciliation, concurrency, hydration и Suspense.",
    short: "Modern React internals and patterns",
    shortRu: "Современные внутренности и паттерны React",
  },
  typescript: {
    title: "TypeScript",
    titleRu: "TypeScript",
    description: "Type modeling, inference, generics, utility types, and safe component contracts.",
    descriptionRu: "Моделирование типов, inference, generics, utility types и безопасные контракты компонентов.",
    short: "Type system for scalable UI codebases",
    shortRu: "Система типов для масштабируемых UI-кодовых баз",
  },
  "browser-apis": {
    title: "Browser APIs",
    titleRu: "Browser API",
    description: "DOM, events, storage, networking, and lifecycle primitives available in the browser.",
    descriptionRu: "DOM, события, storage, network и lifecycle-примитивы браузера.",
    short: "Platform APIs beyond framework abstractions",
    shortRu: "Платформенные API за пределами абстракций фреймворка",
  },
  performance: {
    title: "Performance",
    titleRu: "Производительность",
    description: "Rendering cost, network optimization, bundle strategy, and performance diagnostics.",
    descriptionRu: "Стоимость рендера, оптимизация сети, стратегия бандлов и диагностика производительности.",
    short: "Measurement and optimization discipline",
    shortRu: "Дисциплина измерения и оптимизации",
  },
  "system-design": {
    title: "System Design",
    titleRu: "Системный дизайн",
    description: "Frontend architecture, caching, rendering strategies, resilience, and collaboration boundaries.",
    descriptionRu: "Frontend-архитектура, кеширование, стратегии рендера, resilience и границы ответственности.",
    short: "Large-scale frontend decision making",
    shortRu: "Принятие frontend-решений на большом масштабе",
  },
  "machine-coding": {
    title: "Machine Coding",
    titleRu: "Машинное кодирование",
    description: "Time-boxed implementation drills focused on correctness, accessibility, and maintainability.",
    descriptionRu: "Практика реализации в ограниченное время с фокусом на корректность, доступность и поддерживаемость.",
    short: "Execution under interview pressure",
    shortRu: "Выполнение под давлением интервью",
  },
  architecture: {
    title: "Architecture",
    titleRu: "Архитектура",
    description: "Feature boundaries, ownership, design systems, and long-term codebase evolution.",
    descriptionRu: "Границы фич, ownership, дизайн-системы и долгосрочная эволюция кодовой базы.",
    short: "Scalable team-facing frontend architecture",
    shortRu: "Масштабируемая frontend-архитектура для команд",
  },
};
