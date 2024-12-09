/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/buttons";
import { OpenMessageButton } from "@/components/buttons/OpenMessageBtn";
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import Badge from "@/components/texts/Badge";
import { cashIcon, downArrowIcon, shareIcon } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

import CampaignDetailsItems from "./CampaignDetailsItems";

/* eslint-disable @next/next/no-img-element */

export default function CampaignDetailPageHeader({
  campaign,
  userType,
}: {
  campaign: CampaignProps;
  userType?: "brand" | "influencer";
}) {
  const currentURL = window.location.href;
  const param = currentURL.includes("completed");
  const influencer = currentURL.includes("influencer");
  const ongoing = currentURL.includes("ongoing");
  return (
    <div
      className={`border-b pb-6 ${userType === "brand" ? "rounded-2xl bg-[url('/images/financialOverviewBG.png')] px-5 py-5 text-white" : ""}`}
    >
      <div className="">
        {userType === "brand" ? (
          <div className="flex items-center justify-between">
            <div>
              <OpenMessageButton>Open Campaign</OpenMessageButton>
            </div>
            <button className="flex items-center gap-1 text-[10px] minDesktop:text-[13px]">
              Show More Details <span>{downArrowIcon()}</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <Badge className="bg-[#DBF0FF] px-2 py-2 font-medium lg:justify-center">
              {campaign.status + " Campaign"}
            </Badge>
            {influencer && !param ? (
              <div className="hidden ipadMiniAbove:block">Posted 4hrs ago</div>
            ) : (
              <div className="absolute right-2 top-[42%] flex flex-row items-center gap-2 bg-white md:relative lg:relative">
                <p className="text-[16px] font-medium text-[#595959] minDesktop:text-[13px]">
                  Show More Details
                </p>
                <span>{downArrowIcon()}</span>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="h-[70px] w-[70px]"
        />
        <div className="ml-4 flex flex-col justify-between py-1">
          <div className="flex items-center gap-4">
            <h4
              className={`text flex items-center gap-8 font-semibold minDesktop:text-2xl minDesktop:font-bold ${userType === "brand" ? "text-white" : "text-primary"}`}
            >
              {campaign.title}
              <div className="hidden minDesktop:block">
                {!param && <ShareCampaignBtn />}
              </div>
              <div className="block minDesktop:hidden">
                <div className="text-blue minDesktop:hidden">{shareIcon()}</div>
              </div>
            </h4>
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
              <p className="text-[10px] lg:text-[12px]">
                (+including product samples).
              </p>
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
      {ongoing && (
        <div className="mt-4 minDesktop:hidden">
          <Button variant="blue">Open Message</Button>
        </div>
      )}
    </div>
  );
}
