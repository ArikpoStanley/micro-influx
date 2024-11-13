"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/routes";
import { useUserStore } from "@/stores/userSlice.ts";

import { Button, GoogleAuthButton } from "../buttons";
import { InputField, PasswordField } from "../inputs";
import { CustomLink } from "../texts";

function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const { userType } = useAuth();
  const { login, error, isLoading, isAuthenticated } = useUserStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  useEffect(() => {
    if (isAuthenticated) {
      router.push(`dashboard/${userType}`);
    }
  }, [isAuthenticated, router, userType]);

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[31.25rem] ipadPro:max-w-md"
    >
      <div>
        <GoogleAuthButton disabled className="cursor-pointer">
          Sign in with Google
        </GoogleAuthButton>
      </div>

      <div className="my-4 flex items-center justify-center">
        <p className="text-navyBlueNormal">OR</p>
      </div>

      <div className="mb-[25px] space-y-[30px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-[4px]">
            <InputField
              label="Email*"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
            {error && <div className="text-sm text-error">{error}</div>}
          </div>

          <div className="flex flex-col gap-2">
            <PasswordField
              label="Password*"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="flex w-full justify-end">
              <CustomLink
                href={ROUTES.FORGOT_PASSWORD}
                className="text-blueDarker"
              >
                Forgot Password?
              </CustomLink>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="minDesktop:mt-5">
          <Button
            type="submit"
            className="w-full text-whiteLight"
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </Button>
        </div>

        <div className="flex w-full justify-center gap-1 text-center">
          <span className="text-[14px] font-normal text-primary minDesktop:text-[16px]">
            Don&apos;t have an Account?{" "}
          </span>
          <CustomLink href={ROUTES.REGISTRATION}>Sign up</CustomLink>
        </div>
      </div>
    </form>
  );
}

export default SignInForm;
