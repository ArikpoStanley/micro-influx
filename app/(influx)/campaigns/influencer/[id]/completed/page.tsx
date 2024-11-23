/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
import React from "react";

import SquareButton from "@/components/buttons/OpenMessageBtn";
import { Campaigns } from "@/data/dummyDatas";
import {
  hamburgerMenu,
  tailedBackArrow,
  tailedBackArrowSm,
} from "@/helpers/svgs";
import { CampaignProps } from "@/types";
import CampaignDetailPageBody from "@/(influx)/campaigns/components/CampaignDetailPageBody";
import CampaignDetailPageHeader from "@/(influx)/campaigns/components/CampaignDetailPageHeader";
import CampaignReciept from "@/(influx)/campaigns/components/CampaignReciept";

// import CampaignDetailPageBody from "../../components/CampaignDetailPageBody";
// import CampaignDetailPageHeader from "../../components/CampaignDetailPageHeader";
// import CampaignReciept from "../../components/CampaignReciept";

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

export default function CampaignDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find(
    (campaign: CampaignProps) => campaign.id === +id
  );
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a className="minDesktop:hidden" href="/campaigns/influencer">
            {tailedBackArrowSm()}
          </a>
          <a className="hidden minDesktop:block" href="/campaigns/influencer">
            {tailedBackArrow()}
          </a>
          <h4 className="hidden text-2xl font-medium text-primary minDesktop:block">
            {campaign?.status} Campaigns /
          </h4>
          <span className="text-lg font-normal">{campaign?.title}</span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>
        {campaign?.status.toLowerCase() === "ongoing" && (
          <div className="hidden minDesktop:block">
            <SquareButton
              text="Open Message"
              onClick={() => {
                //TODO: implement this method
              }}
            />
          </div>
        )}
      </div>
      {campaign && (
        <div className="mt-4">
          {campaign.status.toLowerCase() === "completed" && (
            <CampaignReciept campaign={campaign} />
          )}
          <div className="mt-5 rounded-2xl minDesktop:shadow-lg  bg-white lg:p-5 md:p-5">
            <CampaignDetailPageHeader campaign={campaign} />
            <CampaignDetailPageBody />
          </div>
        </div>
      )}
    </>
  );
}
