"use client";

import InfluencerReviewSection from "@/components/InfluencerReviewSection";
import StatSection from "@/components/StatSection";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";

import ActiveAccount from "../components/ActiveAccount";
import BioSection from "../components/BioSection";
import PreviousCollaboration from "../components/PreviousCollaboration";
import ProfileHeader from "../components/ProfileHeader";
import RateCardSection from "../components/RateCardSection";
import SpecialSkillsSection from "../components/SpecialSkillsSection";

export default function ProfiePage() {
  return (
    <>
      <header className="hidden justify-between minDesktop:flex">
        <h3 className="text-[1.9375rem] font-medium text-primary">Profile</h3>
        <HeaderNotifBtns />
      </header>

      <ProfileHeader isInfluencer={true} />

      <div className="flex w-full flex-col justify-center xl:flex-row xl:gap-2 maxDesktop:justify-start">
        <BioSection />
        <SpecialSkillsSection />
      </div>

      <div className="w-full items-start gap-4 xl:mb-6 xl:grid xl:grid-cols-[1fr_1fr_21.75rem] xl:grid-rows-[39.375rem] 2xl:grid-rows-[43.75rem] ultraWide:grid-rows-[50rem]">
        <StatSection />
        <ActiveAccount />
      </div>
      <div>
        <RateCardSection />
      </div>

      <div className="flex flex-col-reverse gap-2 xl:flex-row">
        <InfluencerReviewSection />
        <PreviousCollaboration />
      </div>
    </>
  );
}
