import { create } from 'zustand'

const useGeneralStore = create((set) => ({
  currentPage: '',
  increasePopulation: () => set((page: string) => ({ currentPage: page })),
}))