import React from "react";

import { Button } from "../buttons";
import { InputField, PasswordField } from "../inputs";

function ResetPasswordForm() {
  return (
    <form className="mb-[20px] space-y-[30px]">
      <div className="flex flex-col gap-[4px]">
        <PasswordField
          label="New Password*"
          labelClass="text-[14px] md:text-[16px] font-medium"
          placeholder="Enter your password"
        />
      </div>
      <div className="flex flex-col gap-[4px]">
        <PasswordField
          label="Confirm New Password*"
          labelClass="text-[14px] md:text-[16px] font-medium"
          placeholder="Enter your password"
        />
      </div>
      <Button>Reset Password</Button>
    </form>
  );
}

export default ResetPasswordForm;
