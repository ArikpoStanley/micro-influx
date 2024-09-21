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
    <div className="minDesktop: hidden grid-cols-5 items-center justify-between gap-2 border-b-[2px] border-t-[0.2px] px-6 py-4 text-[13px] minDesktop:grid">
      <div className="col-span-2 flex items-center minDesktop:gap-4">
        <Image height={64} width={64} src={data.image} alt={data.title} />
        <a href={`brand/${data.id}`} className="font-semibold text-primary">
          {data.title}
        </a>
      </div>
      {/* {headers.slice(1).map((header, index) => <p className='' key={index}>{data[header.key as keyof CampaignProps]}</p>)} */}

      <p className="text-navyBlueNormal">
        {data[headers[1].key as keyof CampaignProps]}
      </p>

      <CampaignStatus status={status} />

      <p className="font-medium text-navyBlueNormal minDesktop:pl-14">
        {data[headers[3].key as keyof CampaignProps]}
      </p>
    </div>
  );
}
