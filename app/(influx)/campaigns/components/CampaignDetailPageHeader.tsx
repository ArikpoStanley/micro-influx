/* eslint-disable @next/next/no-img-element */
import React from "react";

import { Button } from "@/components/buttons";
import SquareButton, {
  OpenMessageButton,
} from "@/components/buttons/OpenMessageBtn";
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { cashIcon, downArrow, downArrowIcon, shareIcon } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

import CampaignStatus from "../components/CampaignStatus";
import CampaignDetailsItems from "./CampaignDetailsItems";

export default function CampaignDetailPageHeader({
  campaign,
  userType,
}: {
  campaign: CampaignProps;
  userType?: "brand" | "influencer";
}) {
  return (
    <div
      className={`border-b pb-6 ${userType === "brand" ? 'rounded-2xl bg-[url("/images/financialOverviewBG.png")] px-5 py-5 text-white' : ""}`}
    >
      <div className="">
        {userType === "brand" ? (
          <div className="flex items-center justify-between">
            <div>
              <OpenMessageButton>Open Campaign</OpenMessageButton>
            </div>
            {/* <SquareButton text='Open Campaign' onClick={() => {
                            //TODO: implement this method
                        }} userType={userType} /> */}

            <button className="flex items-center gap-1 text-[10px] minDesktop:text-[13px]">
              Show More Details <span>{downArrowIcon()}</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <CampaignStatus
              status={CampaignStatuses[campaign.status.toLowerCase()]}
            />
            <p className="text-[10px] minDesktop:text-[13px]">
              Posted {campaign.posted}
            </p>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="h-[64px] w-[64px]"
        />
        <div className="ml-4 flex flex-col justify-between py-1">
          <div className="flex items-center gap-4">
            <h4
              className={`text font-semibold minDesktop:text-2xl minDesktop:font-bold ${userType === "brand" ? "text-white" : "text-primary"}`}
            >
              {campaign.title}
            </h4>
            <div className="hidden minDesktop:block">
              <ShareCampaignBtn userType={userType} />
            </div>
            <div className="text-white minDesktop:hidden">{shareIcon()}</div>
          </div>
          <div className="mt-2 gap-10 minDesktop:flex">
            <div
              className={`flex items-center gap-2 ${userType === "brand" ? "text-white" : "text-grayish"}`}
            >
              <div className="w-3 ipadMiniAbove:w-6">{cashIcon()}</div>
              <h6 className="text-[13px] font-bold minDesktop:text-xl">
                {campaign.fee}
              </h6>
              <p className="text-[10px]">(+including product samples).</p>
            </div>

            <div className="hidden minDesktop:block">
              <CampaignDetailsItems userType={userType} campaign={campaign} />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-1 minDesktop:hidden">
        <CampaignDetailsItems userType={userType} campaign={campaign} />
      </div>
      <div className="mt-4 minDesktop:hidden">
        <Button variant="white">Open Message</Button>
      </div>
    </div>
  );
}
