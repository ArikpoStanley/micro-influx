"use client";

import React from "react";

import Tab from "@/components/tab/Tab";
import { historyTabNames } from "@/data/appData";
import { historyTabsData } from "@/data/dummyDatas";
import { CampaignProps, CampaignTabDataProps } from "@/types";

import EarningHistoryHeader from "./components/EarningsHeader";
import EarningsRender from "./components/EarningsRender";
import EarningsItem from "./components/table/EarningsItem";

export default function EarningsPage() {
  return (
    <div className="overflow-x-hidden">
      <EarningHistoryHeader />
      <div className="mt-6">
        <Tab
          tabs={historyTabNames}
          tabData={historyTabsData}
          renderSavedTab={(tabData: CampaignProps[]) => (
            <EarningsRender campaigns={tabData} />
          )}
          renderTableTab={(tabData: CampaignTabDataProps) => (
            <EarningsItem tabData={tabData} />
          )}
        />
      </div>
    </div>
  );
}
