import { Button } from "@/app/components/Button";
import { TextField } from "@/app/components/TextField";
import React from "react";

function page() {
  return (
    <div>
      <header className="mb-[50px]">
        <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
          Reset Password
        </p>
        <p className="max-w-[391px] font-normal text-primary ">
        Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <label className="font-medium text-base text-[#053559]">
        New Password
      </label>
      <div className="flex flex-col gap-[4px]">
        <TextField placeholder="Enter Your Password" icon="eye" type="password" />
        <Button label="Reset Password" />
      </div>
    </div>
  );
}

export default page;
