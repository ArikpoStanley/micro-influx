import  ForgotPasswordForm  from '@/components/influx-forms/ForgotPasswordForm';
import React from "react";

function page() {
  return (
    <>
      <header className="mb-[50px]">
        <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
          Forgot Password
        </p>
        <p className="max-w-[391px] font-normal text-navyBlueNormal ">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <ForgotPasswordForm />
    </>
  );
}

export default page;
