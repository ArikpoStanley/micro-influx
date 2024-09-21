import React from "react";

import ResetPasswordForm from "@/components/influx-forms/ResetPasswordForm";

function page() {
  return (
    <>
      <div className="flex flex-col gap-10">
        <header className="flex flex-col gap-2">
          <p className="font-primary text-[18px] font-semibold text-primary md:text-[24px]">
            Reset Password
          </p>
          <p className="max-w-[391px] text-[14px] font-normal text-navyBlueNormal md:text-[20px]">
            Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
            rhoncus neque tortor euismod in sed.
          </p>
        </header>
        <ResetPasswordForm />
      </div>
    </>
  );
}

export default page;
