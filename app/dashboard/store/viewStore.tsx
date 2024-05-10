import { ViewOptions } from '@/app/types'
import { create } from 'zustand'

export const useViewStore = create((set) => ({
  view: 'list',
  setView: (view: ViewOptions) => set({ view }),
}))