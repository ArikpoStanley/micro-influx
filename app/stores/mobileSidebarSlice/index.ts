import { StateCreator } from "zustand";

export type SideNavViewOptions = "true" | "false";

export type ShowSideNavStoreType = {
  showSideNav: SideNavViewOptions;
  setShowSideNav: (value: SideNavViewOptions) => void;
};

export const createShowSideNavStoreSlice: StateCreator<ShowSideNavStoreType> = (
  set
) => ({
  showSideNav: "false",
  setShowSideNav: (showSideNav: SideNavViewOptions) => set({ showSideNav }),
});
