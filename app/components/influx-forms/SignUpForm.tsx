"use client";

import { useState } from "react";

import { z } from "zod";

import { ROUTES } from "@/routes";
import { signUpSchema } from "@/utils/validations/formSchemas";

import { Button, GoogleAuthButton } from "../buttons";
import { InputField, PasswordField } from "../inputs";
import { CustomLink } from "../texts";

type SignUpFormProps = {
  company?: boolean;
};

type FormData = z.infer<typeof signUpSchema> & { company?: boolean };

type FormErrors = {
  [field in keyof FormData]?: { _errors: string[] };
};

function SignUpForm({ company = false }: SignUpFormProps) {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
    company,
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = signUpSchema.safeParse(formData);

    if (!result.success) {
      const newErrors = result.error.format() as FormErrors;
      setErrors(newErrors);
    } else {
      // console.log("Form submitted successfully:", formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <GoogleAuthButton disabled className="cursor-pointer">
          Sign up with Google
        </GoogleAuthButton>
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
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              hasError={!!errors.firstName}
              helperText={errors.firstName?._errors?.[0]}
            />
          </div>
          <div className="w-full md:w-1/2">
            <InputField
              label="Last Name*"
              labelClass="text-base md:ml-0.5"
              placeholder="Enter your Last Name here"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              hasError={!!errors.lastName}
              helperText={errors.lastName?._errors?.[0]}
            />
          </div>
        </div>

        {company && (
          <InputField
            label="Company Name*"
            labelClass="text-base"
            placeholder="Enter your Company Name"
            value={formData.companyName || ""}
            onChange={(e) => handleInputChange("companyName", e.target.value)}
            hasError={!!errors.companyName}
            helperText={errors.companyName?._errors?.[0]}
          />
        )}

        <InputField
          label="Email*"
          type="email"
          labelClass="text-base"
          placeholder="Enter your Email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          hasError={!!errors.email}
          helperText={errors.email?._errors?.[0]}
        />

        <div className="flex flex-col gap-8">
          <div>
            <PasswordField
              label="Password*"
              labelClass="text-base"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              hasError={!!errors.password}
              helperText={errors.password?._errors?.[0]}
            />
            {!errors.password ? (
              <p className="mt-1 text-sm font-normal leading-[1.4rem] text-navyBlueNormal md:mt-2 md:text-base md:font-medium md:leading-[1.6rem]">
                Password must be 8+ characters with upper, lower, number, and
                special character
              </p>
            ) : null}
          </div>

          <PasswordField
            label="Confirm Password*"
            labelClass="text-base"
            placeholder="Enter your password"
            value={formData.confirmPassword}
            onChange={(e) =>
              handleInputChange("confirmPassword", e.target.value)
            }
            hasError={!!errors.confirmPassword}
            helperText={errors.confirmPassword?._errors?.[0]}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="md:mt-4">
          <Button type="submit" className="">
            Sign Up
          </Button>
        </div>
        <div className="w-full text-center">
          <span className="flex items-center justify-center gap-1 text-sm font-light text-whiteDarker">
            Already have an Account?{" "}
            <CustomLink href={ROUTES.LOGIN}>Log In</CustomLink>
          </span>
        </div>
      </div>
      <div className="mt-10 hidden text-center text-xs font-normal leading-5 text-whiteDark md:block">
        <p>
          By registering, you agree to our{" "}
          <span className="text-blueNormal">Terms and Conditions</span> and{" "}
          <span className="text-blueNormal">Privacy Policy</span>. Please ensure
          you have read and understood them.
        </p>
      </div>
    </form>
  );
}

export default SignUpForm;
