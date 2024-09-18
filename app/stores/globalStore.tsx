import { create } from 'zustand'
import { createUserTypeSlice, UserTypeSlice } from './userTypeSlice'
import { createCurrentPageSlice, CurrentPageSlice } from './currentPageSlice'
import {createViewStoreSlice,ViewStoreType} from "./dashboardSlice";

export const useGlobalStore = create<UserTypeSlice & CurrentPageSlice & ViewStoreType>((...args) => ({
  ...createUserTypeSlice(...args),
  ...createCurrentPageSlice(...args),
  ...createViewStoreSlice(...args),
}))
