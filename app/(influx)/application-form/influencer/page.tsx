"use client";
import React, { useState } from "react";
import MobileSideNavMenu from "@/(influx)/dashboard/components/MobileSideNavMenu";
import InfluencerApplicationHeader from "@/components/headers/influencer-application-form-header";
import InfluencerApplicationHeaderMobile from "@/components/headers/influencer-application-form-headerMobile";
import InfluencerApplicationForm from "@/components/influx-forms/influencer-application-form";
import { Heading } from "@/components/texts";
import { Campaigns } from "@/data/dummyDatas";
import {
  hamburgerMenu,
  tailedBackArrow,
  tailedBackArrowSm,
} from "@/helpers/svgs";
import { useGlobalStore } from "@/stores/globalStore";
import { CampaignProps } from "@/types";


function InfluencerApplicationFormPage() {
  const [apply, setApply] = useState<any>(false);
  const { showSideNav, setShowSideNav } = useGlobalStore((state) => ({
    showSideNav: state.showSideNav,
    setShowSideNav: state.setShowSideNav,
  }));
  const campaign = Campaigns.find(
    (campaign: CampaignProps) => campaign.id === 1
  );
  if (!campaign) return null;
  
  return (
    <>
      {showSideNav === "true" && <MobileSideNavMenu />}
     <div className="md:block hidden">
     <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="hidden md:flex">{tailedBackArrow()}</span>
          <span className="md:hidden">{tailedBackArrowSm()}</span>
          <Heading className="text-base font-medium md:text-[25px]">
            Application Form
          </Heading>
        </div>
        <button onClick={() => setShowSideNav("true")} className="md:hidden">
          {hamburgerMenu()}
        </button>
      </div>
      <InfluencerApplicationHeader campaign={campaign} userType="brand" />
      <div className="md:shadow-cardShadow mt-4 bg-white px-4 py-4 md:flex md:gap-[50px] md:rounded-2xl md:px-6 md:py-10">
        <div className="flex lg:gap-16 md:w-[50%]">
          <div>
            <Heading className="text-[18px] font-medium">
              Let’s Start with a strong title and campaign type.
            </Heading>
            <p className="text-base font-normal text-whiteDarker">
              This helps your job post stand out to the right candidates. it’s
              the first thing they’ll see, so make it count!
            </p>
          </div>
        </div>

        <div className="">
          <InfluencerApplicationForm />
        </div>
      </div>
     </div>

     {!apply && (
      <div className="block md:hidden">
      <div className="mb-5 flex items-center justify-between">
         <div className="flex items-center gap-2">
           <span className="hidden md:flex">{tailedBackArrow()}</span>
           <span className="md:hidden">{tailedBackArrowSm()}</span>
           <Heading className="text-base font-medium md:text-[25px]">
            Campaign Details
           </Heading>
         </div>
         <button onClick={() => setShowSideNav("true")} className="md:hidden">
           {hamburgerMenu()}
         </button>
       </div>
       <InfluencerApplicationHeaderMobile setApply={()=> setApply(true)} campaign={campaign} userType="brand" />
      </div>
     )}

     {apply &&(
      <div className="block md:hidden">
      <div className="mb-5 flex items-center justify-between">
         <div className="flex items-center gap-2">
           <span className="hidden md:flex" onClick={() => setApply(false)}>{tailedBackArrow()}</span>
           <span className="md:hidden" onClick={() => setApply(false)}>{tailedBackArrowSm()}</span>
           <Heading className="text-base font-medium md:text-[25px]">
            Application Form
           </Heading>
         </div>
         <button onClick={() => setShowSideNav("true")} className="md:hidden">
           {hamburgerMenu()}
         </button>
       </div>
       <div className="md:shadow-cardShadow bg-white px-2 pb-4 md:flex md:gap-[60px] md:rounded-2xl md:px-8 md:py-10">
         <div className="flex lg:gap-16 md:w-[45%] pb-5">
           <div>
             <Heading className="text-[25px] font-medium">
               Let’s Start with a strong title and campaign type.
             </Heading>
             <p className="text-base font-normal text-whiteDarker">
               This helps your job post stand out to the right candidates. it’s
               the first thing they’ll see, so make it count!
             </p>
           </div>
         </div>
 
         <div className="">
           <InfluencerApplicationForm />
         </div>
       </div>
      </div>
     )}
    </>
  );
}

export default InfluencerApplicationFormPage;
