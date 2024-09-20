import { StateCreator } from "zustand";

export interface CurrentPageSlice {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const createCurrentPageSlice: StateCreator<CurrentPageSlice> = (
  set
) => ({
  currentPage: "",
  setCurrentPage: (page: string) => set((state) => ({ currentPage: page })),
});
