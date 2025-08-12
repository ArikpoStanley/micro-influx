import React from "react";

import { CampaignTabDataProps, HistoryCampaignProps } from "@/types";

import BrandItemMobile from "./BrandItemMobile";
import TableColumn from "./TableColumn";

export default function BrandItem({tabData}: {tabData: CampaignTabDataProps}) {
  return (
    <div className="w-full px-1 ">
      <div className="">
        {tabData.data.map((data: HistoryCampaignProps, index: number) => {
          return (
            <div key={index} className="">
              <TableColumn data={data} headers={tabData.headers} />
              <BrandItemMobile data={data} headers={tabData.headers} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
