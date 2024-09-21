import React from "react";

import SignUpForm from "@/components/influx-forms/SignUpForm";

function page() {
  return (
    <>
      <header className="mb-[50px]">
        <p className="mb-[10px] text-[24px] font-medium text-primary">
          Sign Up
        </p>
        <p className="max-w-[391px] text-[20px] font-normal leading-8 text-navyBlueNormal">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <SignUpForm company />
    </>
  );
}

export default page;
