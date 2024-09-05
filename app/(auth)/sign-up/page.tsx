import { Button } from "@/components/Button";
import  SignupAsForm  from "@/components/influx-forms/SignupAsForm";
import { TextField } from "@/components/TextField";
import React from "react";

function page() {
  return (
    <>
      <header className="mb-[30px] md:mb-[50px]">
        
        <p className="max-w-[391px] font-normal text-lg text-navyBlueNormal leading-8">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;

