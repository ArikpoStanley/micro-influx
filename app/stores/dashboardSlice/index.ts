import { create, StateCreator } from 'zustand'

export type ViewOptions = 'grid' | 'list';

export type ViewStoreType = {
    view: ViewOptions;
    setView: (value: ViewOptions) => void;
};


export const createViewStoreSlice: StateCreator<ViewStoreType> = ((set) => ({
  view: 'grid',
  setView: (view: ViewOptions) => set({ view }),
}))


