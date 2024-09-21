"use client";

import React from "react";

import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";

import FavouriteInfluencersSection from "../components/FavouriteInfluencersSection";
import InfluencerReviewSection from "../components/InfluencerReviewSection";
import ProfileHeader from "../components/ProfileHeader";
import StatSection from "../components/StatSection";

export default function ProfiePage() {
  return (
    <>
      <header className="hidden justify-between minDesktop:flex">
        <h3 className="text-[31px] font-medium text-primary">My Profile</h3>
        <HeaderNotifBtns />
      </header>
      <ProfileHeader />
      <div className="grid-cols-3 gap-4 minDesktop:grid">
        <StatSection />
        <FavouriteInfluencersSection />
      </div>
      <div className="grid-cols-3 gap-4 minDesktop:grid">
        <InfluencerReviewSection />
      </div>
    </>
  );
}
