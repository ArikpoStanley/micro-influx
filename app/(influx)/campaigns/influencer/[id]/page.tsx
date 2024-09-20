/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
import React from "react";

import SquareButton from "@/components/buttons/OpenMessageBtn";
import ShareCampaignBtn from "@/components/buttons/ShareCampaignBtn";
import { CampaignStatuses } from "@/data/appData";
import { Campaigns } from "@/data/dummyDatas";
import {
  cashIcon,
  hamburgerMenu,
  peopleIcon,
  shapesIcon,
  tailedBackArrow,
  tailedBackArrowSm,
  timeIcon,
} from "@/helpers/svgs";
import { CampaignProps } from "@/types";

import CampaignDetailPageBody from "../../components/CampaignDetailPageBody";
import CampaignDetailPageHeader from "../../components/CampaignDetailPageHeader";
import CampaignReciept from "../../components/CampaignReciept";
import CampaignStatus from "../../components/CampaignStatus";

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
          <div className="mt-5 rounded-t-2xl minDesktop:p-6 minDesktop:shadow-lg">
            <CampaignDetailPageHeader campaign={campaign} />
            <CampaignDetailPageBody />
          </div>
        </div>
      )}
    </>
  );
}
