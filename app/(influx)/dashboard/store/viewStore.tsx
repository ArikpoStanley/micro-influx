import { ViewOptions } from '@/types'
import { create } from 'zustand'

export const useViewStore = create((set) => ({
  view: 'grid',
  setView: (view: ViewOptions) => set({ view }),
}))