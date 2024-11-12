import Image from "next/image";
import React from "react";

import { CampaignStatuses } from "@/data/appData";
import { CampaignProps, TableHeaderProps } from "@/types";

export default function CampaignItemMobile({
  data,
  headers,
}: {
  data: CampaignProps;
  headers: TableHeaderProps[];
}) {
  const status = CampaignStatuses[data.status.toLowerCase()];

  return (
    <div className="flex items-center border-t py-5 pr-4 minDesktop:hidden ipadPro:hidden">
      <Image height={64} width={64} src={data.image} alt={data.title} />
      <div className="ml-4 flex w-full flex-col gap-[2px]">
        <div className="flex w-full items-center justify-between text-[10px]">
          <p className={`${status.styles} bg-white font-medium`}>
            {status.title}
          </p>
          <p className="text-grayish">{data.date}</p>
        </div>
        <a href={`brand/${data.id}`} className="font-medium text-primary">
          {data.title}
        </a>
        <p className="text-[13px] font-medium text-primary">
          {data[headers[3].key as keyof CampaignProps]}
        </p>
      </div>
    </div>
  );
}
