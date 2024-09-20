import  ForgotPasswordForm  from '@/components/influx-forms/ForgotPasswordForm';
import React from "react";

function page() {
  return (
    <>
      <header className="mb-[40px] minDesktop:mb-[40px]">
        <p className=" text-[18px] minDesktop:text-[24px] mb-[10px] text-primary font-medium">
          Forgot Password
        </p>
        <p className="max-w-[391px] text-[14px] minDesktop:text-[20px] font-normal text-navyBlueNormal leading-6  minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <ForgotPasswordForm />
    </>
  );
}

export default page;
