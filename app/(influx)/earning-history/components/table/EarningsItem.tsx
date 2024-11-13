import React from "react";

import { CampaignProps, CampaignTabDataProps } from "@/types";

import EarningsItemMobile from "./EarningsItemMobile";
import TableColumn from "./TableColumn";

export default function EarningsItem({
  tabData,
}: {
  tabData: CampaignTabDataProps;
}) {
  return (
    <div className="w-full ">
      
      <div className="bg-white lg:p-5 p-2 shadow-lg rounded-2xl " >
      <div className=" lg:w-[96%] md:w-[95%] justify-between px-8 py-5 text-primary text-[16px] lg:flex hidden">
        <p className="font-medium text-[16px]">Campaign Title </p>
        <p className="font-medium text-[16px] ml-5">Date </p>
        <p className="font-medium text-[16px]">Status</p>
        <p className="font-medium text-[16px] mr-4 ">Amount </p>
      </div>
        {tabData.data.map((data: CampaignProps, index: number) => {
          return (
            <div key={index} >
              <TableColumn data={data} headers={tabData.headers} />
              <EarningsItemMobile data={data} headers={tabData.headers} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
