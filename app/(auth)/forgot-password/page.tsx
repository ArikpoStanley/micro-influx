import { Button } from '@/components/buttons'
import { InputField } from "@/components/inputs";
import React from "react";

function page() {
  return (
    <div>
      <header className="mb-[50px]">
        <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
          Forgot Password
        </p>
        <p className="max-w-[391px] font-normal text-primary ">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <form className="space-y-[30px] mb-[20px]">
        <div className="flex flex-col gap-[4px]">
          <InputField label="Email*" placeholder="Enter your email" />
        </div>
        <Button>Reset Password </Button>
      </form>
    </div>
  );
}

export default page;
