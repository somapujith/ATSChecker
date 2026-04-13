import { create } from 'zustand';

export const useUIStore = create((set) => ({
  loading: false,
  loadingMessage: '',
  error: null,
  activeTab: 'overview', // overview, matcher, optimizer, formatting, history
  showExportModal: false,
  
  setLoading: (loading, loadingMessage = '') => set({ loading, loadingMessage }),
  setError: (error) => set({ error }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setShowExportModal: (showExportModal) => set({ showExportModal })
}));
