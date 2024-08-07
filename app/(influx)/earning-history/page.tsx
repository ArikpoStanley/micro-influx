"use client";

import React from "react";
import { historyTabNames } from "@/data/appData";
import EarningHistoryHeader from "./components/EarningsHeader";
import Tab from "@/components/tab/Tab";
import { historyTabsData } from "@/data/dummyDatas";
import EarningsItem from "./components/table/EarningsItem";
import EarningsRender from "./components/EarningsRender";
import { CampaignProps, CampaignTabDataProps } from "@/types";

export default function EarningsPage() {
  return (
    <>
      <EarningHistoryHeader />
      <div className="mt-6">
        <Tab 
        tabs={historyTabNames} 
        tabData={historyTabsData} 
        renderSavedTab={(tabData: CampaignProps[]) => <EarningsRender campaigns={tabData} />} 
        renderTableTab={(tabData: CampaignTabDataProps) => <EarningsItem tabData={tabData} />} />
      </div>
    </>
  );
}
