/* eslint-disable @next/next/no-img-element */
import React from "react";

import TransactionsDetailsItems from "@/(influx)/transaction-history/influencer/components/TransactionsDetailsPageItems";
import TransactionsStatus from "@/(influx)/transaction-history/influencer/components/TransactionsStatus";
import SquareButton from "@/components/buttons/OpenMessageBtn";
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { cashIcon, shareIcon } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

export default function TransactionsDetailPageHeader({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className="border-b pb-6">
      <div className="">
        <div className="flex items-center justify-between">
          <TransactionsStatus
            status={CampaignStatuses[campaign.status.toLowerCase()]}
          />
          <p className="text-[10px] minDesktop:text-[13px]">
            Posted {campaign.posted}
          </p>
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
              <TransactionsDetailsItems campaign={campaign} />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-1 minDesktop:hidden">
        <TransactionsDetailsItems campaign={campaign} />
      </div>
      <div className="mt-4 minDesktop:hidden">
        <SquareButton text="" onClick={() => {}} />
      </div>
    </div>
  );
}
