"use client";
import { useState } from "react";

import React from "react";
import { historyTabNames } from "@/data/appData";
// import { EarningHistoryModal } from "@/components/EarningHistoryModal";
import EarningHistoryHeader from "../earning-history/components/EarningHistoryHeader";
import EarningTab from "./components/EarningTab";


export default function CampaignsPage() {
  return (
    <div className="mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4">
      <EarningHistoryHeader />
      <div className="mt-6"><EarningTab tabs={historyTabNames}/></div>
    </div>
  );
}
