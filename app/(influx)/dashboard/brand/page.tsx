"use client";

import FavouriteInfluencersSection from "../../../components/FavouriteInfluencersSection";
import InfluencerReviewSection from "../../../components/InfluencerReviewSection";
import StatSection from "../../../components/StatSection";
import CampaignOverviewCard from "../../../components/cards/CampaignOverviewCard";
import DashboardHeaderBrand from "../components/DashboardHeaderBrand";

export default function page() {
  return (
<<<<<<< HEAD
    <div className="overflow-x-hidden md:overflow-x-hidden minDesktop:overflow-x-hidden relative">
      <div className="mb-6 overflow-hidden ">
=======
    <div>
      <div className="mb-6 overflow-x-hidden">
>>>>>>> f7d4fb9db96abac83a4e56963378e6b431094465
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
