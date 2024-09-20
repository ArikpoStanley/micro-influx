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
import useGoBack from "@/hooks/useGoBack";
import { CampaignProps } from "@/types";

import EarningsDetailPageBody from "../components/EarningsDetailPageBody";
import EarningsDetailPageHeader from "../components/EarningsDetailPageHeader";
import EarningsReciept from "../components/EarningsReceipt";
import EarningsStatus from "../components/EarningsStatus";

/* eslint-disable @next/next/no-img-element */

export default function EarningsDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find(
    (campaign: CampaignProps) => campaign.id === +id
  );
  const goBack = useGoBack();

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="cursor-pointer minDesktop:hidden" onClick={goBack}>
            {tailedBackArrowSm()}
          </div>
          <div
            className="hidden cursor-pointer minDesktop:block"
            onClick={goBack}
          >
            {tailedBackArrow()}
          </div>
          <h4 className="hidden text-2xl font-medium text-primary minDesktop:block">
            {campaign?.status} Campaigns /
          </h4>
          <span className="text-lg font-normal">{campaign?.title}</span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>
        {campaign?.status.toLowerCase() === "ongoing" && (
          <div className="hidden minDesktop:block">
            <SquareButton text="" onClick={() => {}} />
          </div>
        )}
      </div>
      {campaign && (
        <div className="mt-4">
          {campaign.status.toLowerCase() === "completed" && (
            <EarningsReciept campaign={campaign} />
          )}
          <div className="mt-5 rounded-t-2xl minDesktop:p-6 minDesktop:shadow-lg">
            <EarningsDetailPageHeader campaign={campaign} />
            <EarningsDetailPageBody />
          </div>
        </div>
      )}
    </>
  );
}
