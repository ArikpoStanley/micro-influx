"use client";

import React from "react";

import Tab from "@/components/tab/Tab";
import { campaignTabNames } from "@/data/appData";
import { campaignTabsData } from "@/data/dummyDatas";
import { CampaignProps, CampaignTabDataProps } from "@/types";

import CampaignRender from "../components/CampaignRender";
import CampaignsHeader from "../components/CampaignsHeader";
import CampaignItem from "../components/table/CampaignItem";

export default function CampaignsPage() {
  return (
    <>
      <CampaignsHeader />
      <div className="mt-6 ">
        <Tab
          tabs={campaignTabNames}
          tabData={campaignTabsData}
          renderSavedTab={(tabData: CampaignProps[]) => {
            return <CampaignRender campaigns={tabData} />;
          }}
          renderTableTab={(tabData: CampaignTabDataProps) => {
            return <CampaignItem tabData={tabData} />;
          }}
        />
      </div>
    </>
  );
}
