"use client";

import { useGlobalStore } from "@/stores/globalStore";

import ExploreCampaignsSection from "../ExploreCampaignsSection";
import DashboardHeader from "../components/DashboardHeader";
import FinancialOverview from "../components/FinancialOverview";
import MobileSideNavMenu from "../components/MobileSideNavMenu";
import ProfileInfo from "../components/ProfileInfo";

export default function Dashboard() {
  const showSideNav = useGlobalStore((state) => state.showSideNav);
  return (
    <div>
      <DashboardHeader />
      {showSideNav === "true" && <MobileSideNavMenu />}
      <div className="hidden grid-cols-3 gap-4 py-4 lg:grid">
        <FinancialOverview />
        <ProfileInfo />
      </div>
      <ExploreCampaignsSection />
    </div>
  );
}
