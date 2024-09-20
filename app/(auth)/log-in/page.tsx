import React from "react";

import LogInForm from "@/components/influx-forms/LogInForm";

function page() {
  return (
    <>
      <header className="mb-[40px]">
        <p className="mb-[10px] text-[18px] font-medium text-primary minDesktop:text-[24px]">
          Log In
        </p>
        <p className="max-w-[500px] text-[14px] font-normal leading-6 text-navyBlueNormal minDesktop:text-[20px] minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <LogInForm />
    </>
  );
}

export default page;
