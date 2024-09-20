"use client";

import { useState } from "react";
import React from "react";

import TransactionTab from "@/(influx)/transaction-history/influencer/components/TransactionTab";
import TransactionHistoryHeader from "@/(influx)/transaction-history/influencer/components/TransactionsHeader";
import { transactionHistoryTabNames } from "@/data/appData";

export default function TransactionPage() {
  return (
    <>
      <TransactionHistoryHeader />
      <div className="mt-6">
        <TransactionTab tabs={transactionHistoryTabNames} />
      </div>
    </>
  );
}
