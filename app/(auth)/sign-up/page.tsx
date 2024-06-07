import { Button } from "@/app/components/Button";
import { TextField } from "@/app/components/TextField";
import React from "react";

function page() {
  return (
    <div>
      <header className="mb-[50px]">
        
        <p className="max-w-[391px] font-normal text-primary ">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <p>
        Sign Up as a:
      </p>
      <form className="space-y-[30px] mb-[20px]">
        <div className="flex flex-col gap-[4px]">
          <div className=" flex items-center gap-8 border-[1px] rounded-lg h-28 p-4">
          <input type="radio"  className=" accent-primary"/>
          
          <div >
          <label className="font-medium text-base text-[#053559]">
            Brand
          </label>
          <p>
          Unlock a world of opportunities to expand your reach and elevate your presence.
          </p>
          </div>
          
          </div>
        </div>



        <div className="flex flex-col gap-[4px]">
          <label className="font-medium text-base text-[#053559]">
            Influencer
          </label>
          <input type="radio" className=" accent-primary" />
        </div>

        

        <Button label="Continue" />
      </form>
      <div className="w-full text-center">
              <span className="font-normal text-base text-primary">Already have an Account? <strong className="text-[#0D99FE] font-medium text-base cursor-pointer">Log In</strong></span>
            </div>
    </div>
  );
}

export default page;
