import { StateCreator } from "zustand";

export type UserType = "brand" | "influencer";
export interface UserTypeSlice {
  userType: UserType;
  setUserType: (type: UserType) => void;
}

// the idea is to make sure that navigation is to the right endpoint
export const createUserTypeSlice: StateCreator<UserTypeSlice> = (set) => ({
  userType: "brand",
  setUserType: (type: UserType) => set({ userType: type }),
});
