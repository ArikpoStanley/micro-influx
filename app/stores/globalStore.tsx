import { create } from 'zustand'

interface GlobalStoreState {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const useGlobalStore = create<GlobalStoreState>((set) => ({
  currentPage: '',
  setCurrentPage: (page: string) => set((state) => ({ currentPage: page })),
}))