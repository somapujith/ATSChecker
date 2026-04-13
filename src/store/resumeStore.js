import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useResumeStore = create(
  persist(
    (set) => ({
      file: null, // Note: files cannot be fully persisted via JSON, will be stripped or lost in cache
      fileName: '',
      rawText: '',
      sections: {
        contact: '',
        experience: '',
        education: '',
        skills: '',
        other: ''
      },
      metadata: {
        fileType: '',
        fileSize: 0,
        pageCount: 1
      },
      
      setResume: (data) => set((state) => ({ ...state, ...data })),
      
      clearResume: () => set({
        file: null,
        fileName: '',
        rawText: '',
        sections: { contact: '', experience: '', education: '', skills: '', other: '' },
        metadata: { fileType: '', fileSize: 0, pageCount: 1 }
      })
    }),
    {
      name: 'ats-resume-store',
      // Optional: partial serialize because File objects cannot be persisted
      partialize: (state) => ({ 
        fileName: state.fileName, 
        rawText: state.rawText, 
        metadata: state.metadata 
      }),
    }
  )
);

