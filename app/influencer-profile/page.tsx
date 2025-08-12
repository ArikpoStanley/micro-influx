"use client";

import React from "react";

import FavouriteInfluencersSection from "@/components/shared-ui/FavouriteInfluencersSection";
import InfluencerReviewSection from "@/components/shared-ui/InfluencerReviewSection";
import ProfileHeader from "@/components/shared-ui/ProfileHeader";
import StatSection from "@/components/shared-ui/StatSection";

export default function ProfiePage() {
  return (
    <div className="mx-4 w-full py-4 md:mx-auto minDesktop:px-4 minDesktop:py-10">
      <ProfileHeader />
      <div className="grid-cols-3 gap-4 minDesktop:grid">
        <StatSection />
        <FavouriteInfluencersSection />
      </div>
      <div className="grid-cols-3 gap-4 minDesktop:grid">
        <InfluencerReviewSection />
      </div>
    </div>
  );
}
