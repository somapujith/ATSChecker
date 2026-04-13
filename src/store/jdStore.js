import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useJDStore = create(
  persist(
    (set) => ({
      jobDescriptionText: '',
      jobDescriptionKeywords: [],
      matchScore: 0,
      
      setJD: (text) => set({ jobDescriptionText: text }),
      setJDKeywords: (keywords) => set({ jobDescriptionKeywords: keywords }),
      setMatchScore: (score) => set({ matchScore: score }),
      clearJD: () => set({ jobDescriptionText: '', jobDescriptionKeywords: [], matchScore: 0 })
    }),
    {
      name: 'ats-jd-store'
    }
  )
);

