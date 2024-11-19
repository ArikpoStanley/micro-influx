"use client";

import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";

import ActiveAccount from "../components/ActiveAccount";
import BioSection from "../components/BioSection";
import InfluencerReviewSection from "../components/InfluencerReviewSection";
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

      <ProfileHeader editOption={false} isInfluencer={false} />
      {/* <div className="grid-cols-3 gap-4 minDesktop:grid">
        <StatSection />
        <FavouriteInfluencersSection />
      </div> */}
      <div className="flex w-full flex-col justify-center xl:flex-row xl:gap-2 maxDesktop:justify-start">
        <BioSection />
        <SpecialSkillsSection />
      </div>

      <div className="w-full">
        <ActiveAccount isBrand={true} />
      </div>

      <RateCardSection />

      <div className="grid-cols-[auto_auto_auto] grid-rows-[auto] items-start gap-4 md:grid">
        <PreviousCollaboration />
        <InfluencerReviewSection />
      </div>
    </>
  );
}
