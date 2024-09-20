import { headers } from "next/headers";
import Image from "next/image";
import React from "react";

import { CampaignProps, CampaignTabDataProps } from "@/types";

import BrandItemMobile from "./BrandItemMobile";
import TableColumn from "./TableColumn";
import TableHeader from "./TableHeader";

export default function BrandItem({
  tabData,
}: {
  tabData: CampaignTabDataProps;
}) {
  return (
    <div className="w-full px-1">
      <div className="">
        {tabData.data.map((data: CampaignProps, index: number) => {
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
