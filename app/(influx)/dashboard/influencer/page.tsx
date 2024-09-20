import React from "react";

import ExploreCampaignsSection from "../ExploreCampaignsSection";
import DashboardHeader from "../components/DashboardHeader";
import FinancialOverview from "../components/FinancialOverview";
import ProfileInfo from "../components/ProfileInfo";

export default function Dashboard() {
  return (
    <>
      <DashboardHeader />
      <div className="hidden grid-cols-3 gap-4 py-4 lg:grid">
        <FinancialOverview />
        <ProfileInfo />
      </div>
      <ExploreCampaignsSection />
    </>
  );
}
