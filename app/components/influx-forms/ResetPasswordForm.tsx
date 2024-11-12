"use client";

import { useState } from "react";

import { z } from "zod";

import { resetPasswordSchema } from "@/utils/validations/formSchemas";

import { Button } from "../buttons";
import { PasswordField } from "../inputs";

type ResetPasswordData = z.infer<typeof resetPasswordSchema>;
type FormErrors = {
  [field in keyof ResetPasswordData]?: { _errors: string[] };
};

function ResetPasswordForm() {
  const [formData, setFormData] = useState<ResetPasswordData>({
    newPassword: "",
    confirmNewPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleInputChange = (field: keyof ResetPasswordData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = resetPasswordSchema.safeParse(formData);

    if (!result.success) {
      const newErrors = result.error.format() as FormErrors;
      setErrors(newErrors);
    } else {
      // console.log("Password reset successfully:", formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-[1.25rem] space-y-[1.875rem]">
      <div className="flex flex-col gap-[0.25rem]">
        <div>
          <PasswordField
            label="New Password*"
            labelClass="text-[0.875rem] md:text-[1rem] font-medium"
            placeholder="Enter your new password"
            value={formData.newPassword}
            onChange={(e) => handleInputChange("newPassword", e.target.value)}
            hasError={!!errors.newPassword}
            helperText={errors.newPassword?._errors?.[0]}
          />
          {!errors.newPassword ? (
            <p className="mt-1 text-sm font-normal leading-[1.4rem] text-navyBlueNormal md:mt-2 md:text-base md:font-medium md:leading-[1.6rem]">
              Password must be 8+ characters with upper, lower, number, and
              special character
            </p>
          ) : null}
        </div>
      </div>
      <div className="flex flex-col gap-[0.25rem]">
        <PasswordField
          label="Confirm New Password*"
          labelClass="text-[0.875rem] md:text-[1rem] font-medium"
          placeholder="Confirm your new password"
          value={formData.confirmNewPassword}
          onChange={(e) =>
            handleInputChange("confirmNewPassword", e.target.value)
          }
          hasError={!!errors.confirmNewPassword}
          helperText={errors.confirmNewPassword?._errors?.[0]}
        />
      </div>
      <Button type="submit" className="">
        Reset Password
      </Button>
    </form>
  );
}

export default ResetPasswordForm;
