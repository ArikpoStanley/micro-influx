import  SignupAsForm  from '@/components/influx-forms/SignupAsForm'
import React from "react";
import Logo from '@/components/logo'

function page() {
  return (
    <>
      <header className="mb-[50px]">
        <Logo />
        <p className="max-w-[391px] font-normal text-primary ">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </ >
  );
}

export default page;
