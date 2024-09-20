"use client";

import React, { useState } from "react";

import CampaignCardGrid from "@/(influx)/dashboard/components/CampaignCardGrid";
// import ExploreHeader from './components/ExploreHeader'
import CampaignCardList from "@/(influx)/dashboard/components/CampaignCardList";
import CampaignCardMobile from "@/(influx)/dashboard/components/CampaignCardMobile";
import InfluencerApplicationCardGrid from "@/components/cards/InfluencerApplicationCardGrid";
import InfluencerApplicationCardList from "@/components/cards/InfluencerApplicationCardList";
import InfluencerApplicationCardMobile from "@/components/cards/InfluencerApplicationCardMobile";
import { Campaigns } from "@/data/dummyDatas";
import { ViewStoreType } from "@/stores/dashboardSlice";
import { useGlobalStore } from "@/stores/globalStore";
import { CampaignProps } from "@/types";

import BrandExploreHeader from "./BrandExploreHeader";

export default function BrandExploreCampaignsSection() {
  const view = useGlobalStore((state) => state.view);

  return (
    <>
      <div className="mt-4 hidden minDesktop:block">
        {/* <ExploreHeader /> */}
        <BrandExploreHeader />
        <div
          className={`mt-4 rounded-2xl px-2 ${view === "grid" ? "grid grid-cols-2 gap-4 maxDesktop:grid-cols-3" : "minDesktop:shadow-2xl"}`}
        >
          {Campaigns.map((campaign: CampaignProps, index: number) => {
            return view === "list" ? (
              <InfluencerApplicationCardList key={index} />
            ) : (
              <InfluencerApplicationCardGrid key={index} />
            );
          })}
        </div>
      </div>

      {/* Mobile View */}
      <div className="mt-4 minDesktop:hidden">
        <BrandExploreHeader />
        <div className="mt-4">
          {Campaigns.map((campaign: CampaignProps, index: number) => {
            return <InfluencerApplicationCardMobile key={index} />;
          })}
        </div>
      </div>
    </>
  );
}
