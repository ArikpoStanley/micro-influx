import { CampaignProps, TableHeaderProps } from "@/types";
import Image from "next/image";
import React from "react";
import { CampaignStatuses } from "@/data/appData";
import EarningsStatus from "../EarningsStatus";

export default function EarningsItemMobile({
  data,
  headers,
}: {
  data: CampaignProps;
  headers: TableHeaderProps[];
}) {
  const status = CampaignStatuses[data.status.toLowerCase()];

  return (
    <div className="flex gap-20 minDesktop:hidden items-center justify-between  border-t py-5">
      <div>
        <div className="flex gap-2 ">
          
          <Image height={64} width={64} src={data.image} alt={data.title} />
      
          <div>
            <a
              href={`campaigns/${data.id}`}
              className="font-medium text-primary"
            >
              {data.title}
            </a>
            <p className={`${status.styles} bg-white font-medium`}>
              {status.title}
            </p>
          </div>
        </div>
        <EarningsStatus status={status} />
      </div>

      <div className="flex flex-col gap-2 text-[10px]">
        <p className="text-grayish">{data.date}</p>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="ml-auto"
        >
          <path
            d="M4 17V19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21H18C18.5304 21 19.0391 20.7893 19.4142 20.4142C19.7893 20.0391 20 19.5304 20 19V17M7 11L12 16M12 16L17 11M12 16V4"
            stroke="#0D98FE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-[13px] text-primary font-medium">
          {data[headers[3].key as keyof CampaignProps]}
        </p>
      </div>
    </div>
  );
}
