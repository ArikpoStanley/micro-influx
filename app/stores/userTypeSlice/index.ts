import { StateCreator } from 'zustand';

export interface UserTypeSlice {
  userType: 'brand' | 'influencer';
  setUserType: (type: 'brand' | 'influencer') => void;
}

// the idea is to make sure that navigation is to the right endpoint
export const createUserTypeSlice: StateCreator<UserTypeSlice> = (set) => ({
  userType: 'brand',
  setUserType: (type: 'brand' | 'influencer') => set({ userType: type }),
});
