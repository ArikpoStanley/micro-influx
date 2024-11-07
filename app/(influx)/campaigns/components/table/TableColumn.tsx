import Image from "next/image";
import React from "react";

import { CampaignStatuses } from "@/data/appData";
import { CampaignProps, TableHeaderProps } from "@/types";

import CampaignStatus from "../CampaignStatus";

export default function TableColumn({
  data,
  headers,
}: {
  data: CampaignProps;
  headers: TableHeaderProps[];
}) {
  const status = CampaignStatuses[data.status.toLowerCase()];

  return (
    <div className="hidden lg:flex flex-row items-center justify-between border-b-[2px] border-t-[0.2px] py-6 px-8 mr-10 text-[13px] ">
      <div className="flex it {data[headers[1].key as keyof CampaignProps]}ems-center minDesktop:gap-4">
        <Image height={64} width={64} src={data.image} alt={data.title} />
        <a href={`brand/${data.id}`} className="font-semibold text-primary">
          {data.title}
        </a>
      </div>
      {/* {headers.slice(1).map((header, index) => <p className='' key={index}>{data[header.key as keyof CampaignProps]}</p>)} */}

      <p className="text-navyBlueNormal font-medium text-[16px]">
        {data[headers[1].key as keyof CampaignProps]}
      </p>

      <CampaignStatus status={status} />

      <p className="font-medium text-navyBlueNormal minDesktop:pl-14 text-[16px]">
        {data[headers[3].key as keyof CampaignProps]}
      </p>
    </div>
  );
}
