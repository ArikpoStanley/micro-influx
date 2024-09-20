"use client";

import { useState } from "react";
import React from "react";

import { transactionHistoryTabNames } from "@/data/appData";

import TransactionHistoryHeader from "./components/BrandHeader";
import TransactionTab from "./components/BrandTab";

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
