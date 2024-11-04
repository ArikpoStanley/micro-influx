/* eslint-disable @next/next/no-img-element */
import React from "react";

import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { cashIcon, shareIcon } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

import EarningsDetailsItems from "./EarningsDetailsItems";
import { CampaignStatusProps } from "@/types";



const EarningsStatus = ({
  status,
}: {
  status: CampaignStatusProps;
}) =>{
  return (
    <div
      className={`w-fit lg:flex md:flex hidden items-center justify-between gap-2 rounded-lg px-3 py-2 text-center text-[16px] font-medium minDesktop:text-[16px] ${status.styles}`}
    >
      <p>Campaign Completed</p>
    </div>
  );
};
export default function EarningsDetailPageHeader({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className="border-b pb-6 lg:p-3 md:p-3 p-0">
      <div className="">
        <div className="flex items-center justify-between">
          <EarningsStatus status={CampaignStatuses[campaign.status.toLowerCase()]} />
          <div className="flex flex-row gap-2 items-center lg:relative md:relative absolute top-[47.5%] right-2 bg-white ">
          <p className="text-[16px] text-[#595959] font-medium minDesktop:text-[13px]">
            Show More Details 
          </p>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.25 1.625L8 8.375L14.75 1.625" stroke="#595959" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1.25 1.625L8 8.375L14.75 1.625" stroke="black" stroke-opacity="0.2" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="h-[64px] w-[64px]"
        />
        <div className="ml-4 flex flex-col justify-between py-1">
          <div className="flex items-center gap-4">
            <h4 className="text font-semibold text-primary minDesktop:text-2xl minDesktop:font-bold">
              {campaign.title}
            </h4>
            <div className="hidden minDesktop:block">
              <ShareCampaignBtn />
            </div>
            <div className="text-primary minDesktop:hidden">{shareIcon()}</div>
          </div>
          <div className="mt-1 gap-10 minDesktop:flex">
            <div className="flex items-center gap-2 text-grayish">
              <div>{cashIcon()}</div>
              <h6 className="font-bold minDesktop:text-xl">{campaign.fee}</h6>
              <p className="text-[10px]">(+including product samples).</p>
            </div>

            <div className="hidden minDesktop:block">
              <EarningsDetailsItems campaign={campaign} />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-1 minDesktop:hidden">
        <EarningsDetailsItems campaign={campaign} />
      </div>
      {/* <div className="mt-4 lg:block hidden">
        <SquareButton text="" onClick={() => {}} />
      </div> */}
    </div>
  );
}
