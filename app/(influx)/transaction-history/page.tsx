"use client";
import { useState } from "react";

import React from "react";
import { transactionHistoryTabNames } from "@/data/appData";
// import { EarningHistoryModal } from "@/components/EarningHistoryModal";
import TransactionHistoryHeader from "./components/TransactionsHeader";
import TransactionTab from "./components/TransactionTab";


export default function TransactionPage() {
  return (
    <>
      <TransactionHistoryHeader />
      <div className="mt-6"><TransactionTab tabs={transactionHistoryTabNames}/></div>
    </>
  );
}
