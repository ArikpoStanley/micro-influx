"use client";

import React from "react";

import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";

import BioSection from "../components/BioSection";
import InfluencerReviewSection from "../components/InfluencerReviewSection";
import ProfileHeader from "../components/ProfileHeader";
import SpecialSkillsSection from "../components/SpecialSkillsSection";
import StatSection from "../components/StatSection";
import ActiveAccount from "../components/ActiveAccount";
import RateCardSection from "../components/RateCardSection";
import PreviousCollaboration from "../components/PreviousCollaboration";




export default function ProfiePage() {
  return (
    <>
      <header className="hidden justify-between minDesktop:flex">
        <h3 className="text-[31px] font-medium text-primary">My Profile</h3>
        <HeaderNotifBtns />
      </header>

      <ProfileHeader />
      
      <div className="flex flex-col gap-2 minDesktop:flex-row">
        <BioSection />
        <SpecialSkillsSection />
      </div>

      <div className="grid-cols-3 gap-4 minDesktop:grid">
        <StatSection />
        <ActiveAccount/>
      </div>
      <div>
      <RateCardSection/>
      </div>
      
      <div className="flex flex-col-reverse gap-2 minDesktop:flex-row">
        <InfluencerReviewSection />
        <PreviousCollaboration/>
      </div>
    </>
  );
}
