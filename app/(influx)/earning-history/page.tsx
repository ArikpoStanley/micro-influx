"use client";
import { useState } from "react";

import React from "react";
import { historyTabNames } from "@/data/appData";
import EarningHistoryHeader from "./components/EarningsHeader";
import EarningTab from "./components/EarningTab";

export default function EarningsPage() {
  return (
    <>
      <EarningHistoryHeader />
      <div className="mt-6">
        <EarningTab tabs={historyTabNames} />
      </div>
    </>
  );
}
