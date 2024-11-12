import Image from "next/image";
import React from "react";

import { BrandTransactionStatuses } from "@/data/appData";
import { TableHeaderProps, HistoryProps } from "@/types";
import BrandStatus from "../HistoryStatus";
export default function BrandItemMobile({
  data,
  headers,
}: {
  data: HistoryProps;
  headers: TableHeaderProps[];
}) {
  const status = BrandTransactionStatuses[data?.status.toLowerCase()];

  return (
    // <div className="flex items-center border-t py-5 pr-4 minDesktop:hidden">
    //   <Image height={64} width={64} src={data.image} alt={data.title} />
    //   <div className="ml-4 flex w-full flex-col gap-[2px]">
    //     <div className="flex w-full items-center justify-between text-[10px]">
    //       <p className={`${status.styles} bg-white font-medium`}>
    //         {status.title}
    //       </p>
    //       <p className="text-grayish">{data.date}</p>
    //     </div>
    //     <a href={`campaigns/${data.id}`} className="font-medium text-primary">
    //       {data.title}
    //     </a>
    //     <p className="text-[13px] font-medium text-primary">
    //       {data[headers[3].key as keyof CampaignProps]}
    //     </p>
    //   </div>
    // </div>

    <div className="flex flex-col items-center justify-between border-b py-5 minDesktop:hidden ipadPro:hidden">
    <div className="w-full flex justify-between">
      <div className="flex gap-2">
        <Image height={64} width={64} src={data.image} alt={data.title} />

        <div>
          <a
            href={`campaigns/${data.id}`}
            className="font-medium text-primary text-[16px]"
          >
            {data.title}
          </a>
          <p className="bg-white text-[14px] text-[#595959]">
            Michael Adegboye
          </p>
        </div>
      </div>

      <div >
      <p className=" text-right text-grayish text-[10px]">{data.date}</p>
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
      </div>
    </div>

    <div className="text-[10px] w-full flex flex-row justify-between px-1">
    <BrandStatus status={status}  />
      <p className="text-[16px] font-bold text-primary text-right">
        {data[headers[3].key as keyof HistoryProps]}
      </p>
    </div>
  </div>
  );
}
