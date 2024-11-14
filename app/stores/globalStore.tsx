import { create } from "zustand";

import { CurrentPageSlice, createCurrentPageSlice } from "./currentPageSlice";
import { ViewStoreType, createViewStoreSlice } from "./dashboardSlice";
import {
  ShowSideNavStoreType,
  createShowSideNavStoreSlice,
} from "./mobileSidebarSlice";
import { UserTypeSlice, createUserTypeSlice } from "./userTypeSlice";

export const useGlobalStore = create<
  UserTypeSlice & CurrentPageSlice & ViewStoreType & ShowSideNavStoreType
>((...args) => ({
  ...createUserTypeSlice(...args),
  ...createCurrentPageSlice(...args),
  ...createViewStoreSlice(...args),
  ...createShowSideNavStoreSlice(...args),
}));
