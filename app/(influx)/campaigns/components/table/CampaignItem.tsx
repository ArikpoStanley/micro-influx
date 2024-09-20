import { headers } from "next/headers";
import Image from "next/image";
import React from "react";

import { CampaignProps, CampaignTabDataProps } from "@/types";

import CampaignItemMobile from "./CampaignItemMobile";
import TableColumn from "./TableColumn";
import TableHeader from "./TableHeader";

export default function CampaignItem({
  tabData,
}: {
  tabData: CampaignTabDataProps;
}) {
  return (
    <div className="w-full px-1">
      <TableHeader headers={tabData.headers} />
      <div className="">
        {tabData.data.map((data: CampaignProps, index: number) => {
          return (
            <div key={index} className="">
              <TableColumn data={data} headers={tabData.headers} />
              <CampaignItemMobile data={data} headers={tabData.headers} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
