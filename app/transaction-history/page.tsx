"use client";
import { useState } from "react";

import React from "react";
import { transactionHistoryTabNames } from "@/data/appData";
// import { EarningHistoryModal } from "@/components/EarningHistoryModal";
import TransactionHistoryHeader from "../transaction-history/components/TransactionHistoryHeader";
import TransactionTab from "./components/TransactionTab";


export default function TransactionPage() {
  return (
    <div className="mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4">
      <TransactionHistoryHeader />
      <div className="mt-6"><TransactionTab tabs={transactionHistoryTabNames}/></div>
    </div>
  );
}
