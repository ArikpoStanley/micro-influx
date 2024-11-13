/* eslint-disable @next/next/no-img-element */
import React from "react";

// import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { EarningStatuses } from "@/data/appData";
import { shareIcon } from "@/helpers/svgs";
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
          <EarningsStatus status={EarningStatuses[campaign.status.toLowerCase()]} />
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
            {/* <div className="hidden minDesktop:block">
              <ShareCampaignBtn />
            </div> */}
            <div className="text-primary minDesktop:hidden">{shareIcon()}</div>
          </div>
          <div className="mt-1 gap-10 minDesktop:flex">
            <div className="flex items-center gap-2 text-grayish">
            <svg
                        width="22"
                        height="23"
                        viewBox="0 0 22 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="lg:w-5 lg:h-5 w-3 h-3"
                      >
                        <path
                          d="M2 16C1.45 16 0.979002 15.804 0.587002 15.412C0.195002 15.02 -0.000664969 14.5493 1.69779e-06 14V3H2V14H19V16H2ZM6 12C5.45 12 4.979 11.804 4.587 11.412C4.195 11.02 3.99934 10.5493 4 10V2C4 1.45 4.196 0.979002 4.588 0.587002C4.98 0.195002 5.45067 -0.000664969 6 1.69779e-06H20C20.55 1.69779e-06 21.021 0.196002 21.413 0.588002C21.805 0.980002 22.0007 1.45067 22 2V10C22 10.55 21.804 11.021 21.412 11.413C21.02 11.805 20.5493 12.0007 20 12H6ZM8 10C8 9.45 7.804 8.979 7.412 8.587C7.02 8.195 6.54934 7.99934 6 8V10H8ZM18 10H20V8C19.45 8 18.979 8.196 18.587 8.588C18.195 8.98 17.9993 9.45067 18 10ZM13 9C13.8333 9 14.5417 8.70834 15.125 8.125C15.7083 7.54167 16 6.83334 16 6C16 5.16667 15.7083 4.45834 15.125 3.875C14.5417 3.29167 13.8333 3 13 3C12.1667 3 11.4583 3.29167 10.875 3.875C10.2917 4.45834 10 5.16667 10 6C10 6.83334 10.2917 7.54167 10.875 8.125C11.4583 8.70834 12.1667 9 13 9ZM6 4C6.55 4 7.021 3.804 7.413 3.412C7.805 3.02 8.00067 2.54934 8 2H6V4ZM20 4V2H18C18 2.55 18.196 3.021 18.588 3.413C18.98 3.805 19.4507 4.00067 20 4Z"
                          fill="#0D98FE"
                        />
                      </svg>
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
