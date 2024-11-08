"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ROUTES } from "@/routes";

import { Button, SignupRadioButton } from "../buttons";
import { CustomLink } from "../texts";

function SignupAsForm() {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleContinue = (event: React.FormEvent) => {
    event.preventDefault();

    if (selectedOption === "Brand") return router.push(ROUTES.SIGNUP_BUSINESS);

    router.push(ROUTES.SIGNUP_INFLUENCER);
  };

  return (
    <form onSubmit={handleContinue}>
      <p className="mb-3 text-[16px] font-medium text-[#053559]">
        Sign Up as a:
      </p>
      <div className="mb-[20px] flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <SignupRadioButton
            title="Brand"
            description="Unlock a world of opportunities to expand your reach and elevate your presence."
            name={"signUp"}
            onChange={setSelectedOption}
          />
          <SignupRadioButton
            title="Influencer"
            description="Shine in the spotlight and showcase your talents."
            name={"signUp"}
            onChange={setSelectedOption}
          />
        </div>
        <div>
          <Button
            className=""
            type="submit"
            variant={selectedOption ? "blue" : "disabled"}
            disabled={!selectedOption}
          >
            Continue
          </Button>
        </div>
      </div>
      <div className="w-full text-center">
        <span className="flex items-center justify-center gap-1 text-base font-normal text-primary">
          Already have an Account?{" "}
          <CustomLink href={ROUTES.LOGIN}>Log In</CustomLink>
        </span>
      </div>
    </form>
  );
}

export default SignupAsForm;
