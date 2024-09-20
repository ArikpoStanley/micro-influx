import React from "react";

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { CustomLink } from "@/components/texts";
import { ROUTES } from "@/routes";

function ForgotPasswordForm() {
  return (
    <form className="mb-[20px]">
      <div className="flex flex-col gap-[4px]">
        <InputField label="Email*" placeholder="Enter your email" />
      </div>
      <div className="mt-7 flex flex-col items-center gap-4 minDesktop:mt-10">
        <Button className="text-lightBlue">Reset Password</Button>
        <div className="text-[14px]font-medium grid place-content-center">
          <CustomLink href={ROUTES.LOGIN}>Back to Log In</CustomLink>
        </div>
      </div>
    </form>
  );
}

export default ForgotPasswordForm;
