import ResetPasswordForm from "@/components/influx-forms/ResetPasswordForm";
import React from "react";

function page() {
  return (
    <>
    <div className=" flex flex-col gap-10">
      <header className=" gap-2 flex flex-col">
        <p className="text-[18px] md:text-[24px] text-primary font-primary font-semibold">
          Reset Password
        </p>
        <p className="max-w-[391px] text-[14px] md:text-[20px] font-normal text-navyBlueNormal ">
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
