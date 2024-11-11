"use client";

import React from "react";

import FavouriteInfluencersSection from "../../../components/FavouriteInfluencersSection";
import InfluencerReviewSection from "../../../components/InfluencerReviewSection";
import StatSection from "../../../components/StatSection";
import CampaignOverviewCard from "../../../components/cards/CampaignOverviewCard";
import DashboardHeaderBrand from "../components/DashboardHeaderBrand";

export default function page() {
  return (
    <div className="overflow-x-hidden md:overflow-x-hidden minDesktop:overflow-x-hidden relative">
      <div className="mb-6 overflow-hidden ">
        <DashboardHeaderBrand />
      </div>
      <CampaignOverviewCard />
      <div className="grid-cols-3 gap-4 minDesktop:grid overflow-x-hidden">
        <StatSection />
        <FavouriteInfluencersSection />
      </div>
      <div className="grid-cols-3 gap-4 minDesktop:grid overflow-x-hidden">
        <InfluencerReviewSection />
      </div>
    </div>
  );
}
