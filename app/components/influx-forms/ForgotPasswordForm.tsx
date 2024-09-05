import { Button } from "@/components/buttons";
import React from "react";
import { InputField } from "@/components/inputs";
import { CustomLink } from "@/components/texts";
import { ROUTES } from "@/routes";

function ForgotPasswordForm() {
  return (
    <form className="mb-[20px]">
      <div className="flex flex-col gap-[4px]">
        <InputField label="Email*" placeholder="Enter your email" />
      </div>
      <div className="mt-7 minDesktop:mt-10 flex flex-col items-center gap-4">
      <Button className="text-lightBlue">Reset Password</Button>
      <div className="grid place-content-center text-[14px]font-medium">
        <CustomLink href={ROUTES.LOGIN}>Back to Log In</CustomLink>
      </div>
      </div>
    </form>
  );
}

export default ForgotPasswordForm;
