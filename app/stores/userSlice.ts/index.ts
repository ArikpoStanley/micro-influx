import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserType = "brand" | "influencer";

export interface UserState {
  userType: UserType | null;
  email: string | null;
  error: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface UserActions {
  login: (email: string, password: string) => void;
  clearError: () => void;
  reset: () => void;
}

export type UserStore = UserState & UserActions;

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      userType: null,
      email: null,
      error: null,
      isLoading: false,
      isAuthenticated: false,

      login: async (email: string) => {
        try {
          set({ isLoading: true, error: null });

          await new Promise((resolve) => setTimeout(resolve, 1000));

          if (
            !email.toLowerCase().includes("influencer") &&
            !email.toLowerCase().includes("brand")
          ) {
            throw new Error("Email must contain either influencer or brand");
          }

          const type = email.toLowerCase().includes("brand")
            ? "brand"
            : "influencer";

          set({
            userType: type,
            email,
            isLoading: false,
            isAuthenticated: true,
            error: null,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Login failed",
            isLoading: false,
            isAuthenticated: false,
          });
        }
      },

      clearError: () => set({ error: null }),

      reset: () => {
        localStorage.removeItem("user-store");
        set({
          userType: null,
          email: null,
          error: null,
          isLoading: false,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "user-store",
      partialize: (state) => ({
        userType: state.userType,
        email: state.email,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export function getUserTypeFromStore() {
  return useUserStore.getState().userType;
}
