"use client";

import React from "react";

import { ROUTES } from "@/routes";

import { TextField } from "../TextField";
import { Button, GoogleAuthButton } from "../buttons";
import { InputField, PasswordField } from "../inputs";
import { CustomLink } from "../texts";

type SignUpFormProps = {
  company?: boolean;
};

function SignUpForm({ company }: SignUpFormProps) {
  return (
    <form>
      <div>
        <GoogleAuthButton>Sign up with Google</GoogleAuthButton>
      </div>
      <div className="my-4 flex items-center justify-center">
        <p className="text-navyBlueNormal">OR</p>
      </div>
      <div className="mb-[20px] w-full space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:gap-2">
          <div className="w-full md:w-1/2">
            <InputField
              label="First Name*"
              labelClass="text-base"
              placeholder="Enter your First Name here"
            />
          </div>
          <div className="w-full md:w-1/2">
            <InputField
              label="Last Name*"
              labelClass="text-base md:ml-0.5"
              placeholder="Enter your Last Name here"
            />
          </div>
        </div>

        {company ? (
          <>
            <InputField
              label="Company Name*"
              labelClass="text-base"
              placeholder="Enter your Company Name"
            />
          </>
        ) : null}

        <InputField
          label="Email*"
          labelClass="text-base"
          placeholder="Enter your Email"
        />
        <div className="flex flex-col gap-8">
          <PasswordField
            label="Password*"
            labelClass="text-base"
            placeholder="Enter your password"
          />
          <PasswordField
            label="Confirm Password*"
            labelClass="text-base"
            placeholder="Enter your password"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="md:mt-4">
          <Button>Sign Up </Button>
        </div>
        <div className="w-full text-center">
          <span className="text-sm font-light text-whiteDarker">
            Already have an Account?{" "}
            <CustomLink href={ROUTES.LOGIN}>Log In</CustomLink>
          </span>
        </div>
      </div>
      <div className="mt-10 hidden text-center text-xs font-normal leading-5 text-whiteDark md:block">
        {" "}
        <p>
          {" "}
          By registering, you agree to our{" "}
          <span className="text-blueNormal">Terms and Conditions</span> and{" "}
          <span className="text-blueNormal">Privacy Policy</span>. Please ensure
          you have read and understood them.
        </p>{" "}
      </div>
    </form>
  );
}

export default SignUpForm;
