import  ResetPasswordForm  from '@/components/influx-forms/ResetPasswordForm';
import React from "react";

function page() {
  return (
    <>
      <header className="mb-[50px]">
        <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
          Reset Password
        </p>
        <p className="max-w-[391px] font-normal text-primary ">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <ResetPasswordForm/>
    </>
  );
}

export default page;
