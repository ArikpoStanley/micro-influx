"use client";
import { useState } from "react";

import React from "react";
import { transactionHistoryTabNames } from "@/data/appData";
// import { EarningHistoryModal } from "@/components/EarningHistoryModal";
import TransactionHistoryHeader from "@/(influx)/transaction-history/influencer/components/TransactionsHeader";
import TransactionTab from "@/(influx)/transaction-history/influencer/components/TransactionTab";


export default function TransactionPage() {
  return (
    <>
      <TransactionHistoryHeader />
      <div className="mt-6"><TransactionTab tabs={transactionHistoryTabNames}/></div>
    </>
  );
}
