import React from "react";

import ForgotPasswordForm from "@/components/influx-forms/ForgotPasswordForm";

function page() {
  return (
    <>
      <header className="mb-[40px] minDesktop:mb-[40px]">
        <p className="mb-[10px] text-[18px] font-medium text-primary minDesktop:text-[24px]">
          Forgot Password
        </p>
        <p className="max-w-[391px] text-[14px] font-normal leading-6 text-navyBlueNormal minDesktop:text-[20px] minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <ForgotPasswordForm />
    </>
  );
}

export default page;
