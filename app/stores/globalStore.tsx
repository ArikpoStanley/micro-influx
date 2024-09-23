import { create } from "zustand";

import { CurrentPageSlice, createCurrentPageSlice } from "./currentPageSlice";
import { ViewStoreType, createViewStoreSlice } from "./dashboardSlice";
import { UserTypeSlice, createUserTypeSlice } from "./userTypeSlice";

export const useGlobalStore = create<
  UserTypeSlice & CurrentPageSlice & ViewStoreType
>((...args) => ({
  ...createUserTypeSlice(...args),
  ...createCurrentPageSlice(...args),
  ...createViewStoreSlice(...args),
}));
