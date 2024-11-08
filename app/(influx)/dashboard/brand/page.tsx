"use client";

import FavouriteInfluencersSection from "../../../components/FavouriteInfluencersSection";
import InfluencerReviewSection from "../../../components/InfluencerReviewSection";
import StatSection from "../../../components/StatSection";
import CampaignOverviewCard from "../../../components/cards/CampaignOverviewCard";
import DashboardHeaderBrand from "../components/DashboardHeaderBrand";

export default function page() {
  return (
    <div>
      <div className="mb-6 overflow-x-hidden">
        <DashboardHeaderBrand />
      </div>
      <CampaignOverviewCard />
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
