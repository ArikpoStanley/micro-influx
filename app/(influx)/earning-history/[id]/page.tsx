/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";

import HamburgerTrigger from "@/components/HamburgerTrigger";
import SquareButton from "@/components/buttons/OpenMessageBtn";
import { Campaigns } from "@/data/dummyDatas";
import { tailedBackArrow, tailedBackArrowSm } from "@/helpers/svgs";
import useGoBack from "@/hooks/useGoBack";
import { CampaignProps } from "@/types";

import EarningsDetailPageBody from "../components/EarningsDetailPageBody";
import EarningsDetailPageHeader from "../components/EarningsDetailPageHeader";
import EarningsReciept from "../components/EarningsReceipt";

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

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
          <h4 className="items-center text-[16px] font-medium text-primary lg:text-2xl minDesktop:block">
            Earning History /
          </h4>
          <span className="hidden text-[25px] font-normal text-[#999999] lg:block">
            {" "}
            {campaign?.title}
          </span>
        </div>
        <HamburgerTrigger />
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
          <div className="mt-5 rounded-t-2xl bg-white minDesktop:p-6 minDesktop:shadow-lg">
            <EarningsDetailPageHeader campaign={campaign} />
            <EarningsDetailPageBody />
          </div>
        </div>
      )}
    </>
  );
}
