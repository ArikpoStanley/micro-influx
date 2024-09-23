import React from "react";

import { FinanceOverview } from "@/data/dummyDatas";
import { dot, linkIcon } from "@/helpers/svgs";

import Finance from "./Finance";

export default function FinancialOverview() {
  return (
    <div className='col-span-2 gap-4 rounded-2xl bg-[url("/images/financialOverviewBG.png")] bg-cover px-6 py-4'>
      <div className="flex items-center justify-between border-b pb-2">
        <h6 className="text-xl font-medium text-white">Financial Overview</h6>
        <div className="flex items-center justify-between gap-3 text-base font-normal text-greyLight">
          <a href="#">View all campaigns</a>
          {linkIcon()}
        </div>
      </div>
      <div className="grid grid-cols-3">
        {FinanceOverview.map((finance, idx) => (
          <Finance finance={finance} key={idx} />
        ))}
      </div>
      <div className="flex gap-2 text-base font-normal text-white">
        <h4 className="font-bold">January Summary:</h4>
        <div className="flex items-center gap-2">
          <p>Total Fund in Escrow</p>
          {dot()}
          <p className="font-bold">$350</p>
        </div>
        <div className="flex items-center gap-2">
          <p>Total Income</p>
          {dot()}
          <p className="font-bold">$850</p>
        </div>
      </div>
    </div>
  );
}
