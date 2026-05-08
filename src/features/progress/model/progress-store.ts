"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type QuestionProgress = {
  revealed?: boolean;
  rating?: number;
  visits: number;
  lastVisitedAt?: string;
};

type ProgressState = {
  questionProgress: Record<string, QuestionProgress>;
  markVisited: (slug: string) => void;
  markRevealed: (slug: string) => void;
  rateQuestion: (slug: string, rating: number) => void;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      questionProgress: {},
      markVisited: (slug) =>
        set((state) => ({
          questionProgress: {
            ...state.questionProgress,
            [slug]: {
              ...state.questionProgress[slug],
              visits: (state.questionProgress[slug]?.visits ?? 0) + 1,
              lastVisitedAt: new Date().toISOString(),
            },
          },
        })),
      markRevealed: (slug) =>
        set((state) => ({
          questionProgress: {
            ...state.questionProgress,
            [slug]: {
              ...state.questionProgress[slug],
              visits: state.questionProgress[slug]?.visits ?? 0,
              revealed: true,
            },
          },
        })),
      rateQuestion: (slug, rating) =>
        set((state) => ({
          questionProgress: {
            ...state.questionProgress,
            [slug]: {
              ...state.questionProgress[slug],
              visits: state.questionProgress[slug]?.visits ?? 0,
              rating,
            },
          },
        })),
    }),
    {
      name: "frontend-prep-progress",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
