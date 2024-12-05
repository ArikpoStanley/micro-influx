/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";

import TransactionsDetailPageBody from "@/(influx)/transaction-history/influencer/components/TransactionsDetailPageBody";
import TransactionsDetailPageHeader from "@/(influx)/transaction-history/influencer/components/TransactionsDetailPageHeader";
import Receiept from "@/(influx)/transaction-history/influencer/components/TransactionsReceipt";
import HamburgerTrigger from "@/components/HamburgerTrigger";
import SquareButton from "@/components/buttons/OpenMessageBtn";
import { Campaigns } from "@/data/dummyDatas";
import { tailedBackArrow, tailedBackArrowSm } from "@/helpers/svgs";
import useGoBack from "@/hooks/useGoBack";
import { CampaignProps } from "@/types";

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

export default function TransactionDetailPage() {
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
            <Receiept campaign={campaign} />
          )}
          <div className="mt-5 rounded-t-2xl minDesktop:p-6 minDesktop:shadow-lg">
            <TransactionsDetailPageHeader campaign={campaign} />
            <TransactionsDetailPageBody />
          </div>
        </div>
      )}
    </>
  );
}
