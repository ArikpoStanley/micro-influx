import { Button } from "@/components/Button";
import { TextField } from "@/components/TextField";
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
          <label className="font-medium text-base text-[#053559]">
            Email
          </label>
          <TextField
            placeholder="Enter Your Email"
          />
        </div>
        <Button label="Reset Password" />
      </form>
    </div>
  );
}

export default page;
