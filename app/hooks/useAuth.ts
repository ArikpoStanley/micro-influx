"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { ROUTES } from "@/routes";
import { useUserStore } from "@/stores/userSlice.ts";

export function useAuth() {
  const router = useRouter();
  const { isAuthenticated, userType } = useUserStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace(ROUTES.LOGIN);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  return {
    isAuthenticated,
    userType,
    login: useUserStore.getState().login,
  };
}
