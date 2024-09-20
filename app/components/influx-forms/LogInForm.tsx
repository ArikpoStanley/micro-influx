"use client";
<<<<<<< HEAD

import React from "react";

import { ROUTES } from "@/routes";

import { Button, GoogleAuthButton } from "../buttons";
import { InputField, PasswordField } from "../inputs";
import { CustomLink } from "../texts";
=======
import React from "react";
import { Button, GoogleAuthButton } from "../buttons";
import { InputField, PasswordField } from "../inputs";
import { CustomLink } from "../texts";
import { ROUTES } from "@/routes";
>>>>>>> development

function SignInForm() {
  return (
    <form>
      <div>
        <GoogleAuthButton>Sign in with Google</GoogleAuthButton>
      </div>
      <div className="flex justify-center items-center my-4">
        <p className="text-navyBlueNormal">OR</p>
      </div>
      <div className="space-y-[30px] mb-[25px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-[4px]">
            <InputField label="Email*" placeholder="Enter your email" />
          </div>
          <div className="flex flex-col gap-2">
            <PasswordField
              label="Password*"
              placeholder="Enter your password"
            />
            <div className="w-full flex justify-end">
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
          <Button className="text-lightBlue">Login </Button>
        </div>
        <div className="w-full flex justify-center gap-1 text-center">
          <span className="font-normal text-[14px] minDesktop:text-[16px] text-primary">
            Don&apos;t have an Account?{" "}
            
          </span>
          <CustomLink href={ROUTES.REGISTRATION}>Sign up</CustomLink>
        </div>
      </div>
    </form>
  );
}

export default SignInForm;
