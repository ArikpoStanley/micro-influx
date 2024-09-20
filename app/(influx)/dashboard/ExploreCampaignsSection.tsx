"use client";

import React, { useState } from "react";

import { ViewStoreType } from "@/stores/dashboardSlice";
import { useGlobalStore } from "@/stores/globalStore";

import { Campaigns } from "../../data/dummyDatas";
import CampaignCardGrid from "./components/CampaignCardGrid";
import CampaignCardList from "./components/CampaignCardList";
import CampaignCardMobile from "./components/CampaignCardMobile";
import ExploreHeader from "./components/ExploreHeader";

export default function ExploreCampaignsSection() {
  const view = useGlobalStore((state) => state.view);

  return (
    <div>
      <div className="mt-4 hidden minDesktop:block">
        <ExploreHeader />
        <div
          className={`mt-4 ${view === "grid" ? "grid grid-cols-2 gap-4 md:grid-cols-2 2xl:grid-cols-3" : ""}`}
        >
          {Campaigns.map((campaign, index) => {
            return view === "list" ? (
              <CampaignCardList campaign={campaign} key={index} />
            ) : (
              <CampaignCardGrid campaign={campaign} key={index} />
            );
          })}
        </div>
      </div>

      {/* Mobile View */}
      <div className="mt-4 minDesktop:hidden">
        <div className="mt-4">
          {Campaigns.map((campaign, index) => {
            return <CampaignCardMobile campaign={campaign} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
}
