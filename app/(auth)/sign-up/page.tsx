import React from "react";

import { Button } from "@/components/Button";
import { TextField } from "@/components/TextField";
import SignupAsForm from "@/components/influx-forms/SignupAsForm";

function page() {
  return (
    <>
      <header className="mb-[30px] md:mb-[50px]">
        <p className="max-w-[391px] text-lg font-normal leading-8 text-navyBlueNormal">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;
