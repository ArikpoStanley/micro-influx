import { create } from 'zustand'
import { createUserTypeSlice, UserTypeSlice } from './userTypeSlice'
import { createCurrentPageSlice, CurrentPageSlice } from './currentPageSlice'

export const useGlobalStore = create<UserTypeSlice & CurrentPageSlice>((...args) => ({
  ...createUserTypeSlice(...args),
  ...createCurrentPageSlice(...args),
}))
