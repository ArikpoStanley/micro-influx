"use client";

import React from "react";

import { ROUTES } from "@/routes";

import { Button, SignupRadioButton } from "../buttons";
import { CustomLink } from "../texts";

function SignupAsForm() {
  return (
    <form>
      <p className="mb-3 text-[16px] font-medium text-[#053559]">
        Sign Up as a:
      </p>
      <div className="mb-[20px] flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <SignupRadioButton
            title="Brand"
            description="Unlock a world of opportunities to expand your reach and elevate your presence."
            name={"signUp"}
          />
          <SignupRadioButton
            title="Influencer"
            description="Shine in the spotlight and showcase your talents."
            name={"signUp"}
          />
        </div>
        <div>
          <Button className="text-whiteLight">Continue</Button>
        </div>
      </div>
      <div className="w-full text-center">
        <span className="text-base font-normal text-primary">
          Already have an Account?{" "}
          <CustomLink href={ROUTES.LOGIN}>Log In</CustomLink>
        </span>
      </div>
    </form>
  );
}

export default SignupAsForm;
