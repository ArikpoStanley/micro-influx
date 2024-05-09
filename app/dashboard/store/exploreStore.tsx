import { DisplayOptions } from '@/app/types'
import { create } from 'zustand'

const useExploreStore = create((set) => ({
  display: 'tiles',
  setDisplay: (display: DisplayOptions) => set({ display }),
}))