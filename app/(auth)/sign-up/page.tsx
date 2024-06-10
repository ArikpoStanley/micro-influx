import { Button, SignupRadioButton } from '@/components/buttons'
import React from "react";
import Logo from '@/components/logo'


function page() {
  return (
    <div>
      <header className="mb-[50px]">
        <Logo />
        <p className="max-w-[391px] font-normal text-primary ">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <p className='text-[#053559]'>
        Sign Up as a:
      </p>
      <form className="space-y-[30px] mb-[20px]">
        <SignupRadioButton title="Influencer" description='Shine in the spotlight and showcase your talents.'/>
        <SignupRadioButton title="Brand" description='Unlock a world of opportunities to expand your reach and elevate your presence.'/>
        <div>
          <Button>Continue</Button>
        </div>

      </form>
      <div className="w-full text-center">
        <span className="font-normal text-base text-primary">Already have an Account? <strong className="text-[#0D99FE] font-medium text-base cursor-pointer">Log In</strong></span>
      </div>
    </div>
  );
}

export default page;
