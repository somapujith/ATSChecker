import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAnalysisStore = create(
  persist(
    (set) => ({
      scores: {
        font: 0,
        formatting: 0,
        structure: 0,
        keywords: 0,
        contact: 0,
        readability: 0
      },
      totalScore: 0,
      issues: [],
      strengths: [],
      keywords: { detected: [], missing: [] },
      textStats: { words: 0, sentences: 0, readingLevel: 0 },
      
      setAnalysis: (data) => set((state) => ({ ...state, ...data })),
      
      clearAnalysis: () => set({
        scores: { font: 0, formatting: 0, structure: 0, keywords: 0, contact: 0, readability: 0 },
        totalScore: 0,
        issues: [],
        strengths: [],
        keywords: { detected: [], missing: [] },
        textStats: { words: 0, sentences: 0, readingLevel: 0 }
      })
    }),
    {
      name: 'ats-analysis-store'
    }
  )
);

