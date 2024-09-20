"use client";

import React from "react";

import FavouriteInfluencersSection from "../components/FavouriteInfluencersSection";
import InfluencerReviewSection from "../components/InfluencerReviewSection";
import ProfileHeader from "../components/ProfileHeader";
import StatSection from "../components/StatSection";

export default function ProfiePage() {
  return (
    <>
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
