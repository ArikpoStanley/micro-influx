import Image from "next/image";
import React from "react";

import EarningsStatus from "@/(influx)/earning-history/components/EarningsStatus";
import { CampaignStatuses } from "@/data/appData";
import { CampaignProps, TableHeaderProps } from "@/types";

export default function TableColumn({
  data,
  headers,
}: {
  data: CampaignProps;
  headers: TableHeaderProps[];
}) {
  const status = CampaignStatuses[data.status.toLowerCase()];

  return (
      <div className=" hidden lg:flex items-center justify-between border-b-[1px] border-t-[0.2px] px-6 py-4 text-[13px] roundex-2xl w-full ">
      <div className="flex items-center gap-2">
        <Image height={64} width={64} src={data.image} alt={data.title} />
       <div className="flex flex-col">
       <div className="flex flex-col gap-4">
          <a
            href={`/earning-history/${data.id}`}
            className="text-base font-bold leading-6 text-primary"
          >
            {data.title}
          </a>
       
        </div>

        <div>
        <a
            href={`/earning-history/${data.id}`}
            className="text-base font-normal text-grayish"
          >
            {data.title}
          </a>
        </div>
       </div>

      </div>

      {/* {headers.slice(1).map((header, index) => <p className='' key={index}>{data[header.key as keyof CampaignProps]}</p>)} */}
      <div>
      <p className="text-navyBlueNormal">
        {data[headers[1].key as keyof CampaignProps]}
      </p>
      </div>

      <EarningsStatus status={status} />

      <div className="flex items-center gap-20">
        <p className="font-medium text-navyBlueNormal">
          {data[headers[3].key as keyof CampaignProps]}
        </p>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 17V19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21H18C18.5304 21 19.0391 20.7893 19.4142 20.4142C19.7893 20.0391 20 19.5304 20 19V17M7 11L12 16M12 16L17 11M12 16V4"
            stroke="#0D98FE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
