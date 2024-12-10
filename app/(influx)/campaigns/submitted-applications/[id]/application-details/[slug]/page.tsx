"use client";

import { useParams, useRouter } from "next/navigation";

import HamburgerTrigger from "@/components/HamburgerTrigger";
import { Campaigns } from "@/data/dummyDatas";
import { tailedBackArrow, tailedBackArrowSm } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

import TransactionsDetailHeader from "../../../_components/TransactionsDetailHeader";
import TransactionsDetail from "../../../_components/TransactionsDetails";

export default function ApplicationDetails() {
  const { slug } = useParams();
  const router = useRouter();

  const campaign = Campaigns.find(
    (campaign: CampaignProps) => campaign.id === +slug
  );

  const handleBack = () => router.back();

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a className="cursor-pointer minDesktop:hidden" onClick={handleBack}>
            {tailedBackArrowSm()}
          </a>
          <a
            className="hidden cursor-pointer minDesktop:block"
            onClick={handleBack}
          >
            {tailedBackArrow()}
          </a>
          <h4 className="hidden text-2xl font-medium text-primary minDesktop:block">
            TechGuru Tech Review Series/
          </h4>
          <span className="text-lg font-normal text-blueDarker">
            Influencer Application
          </span>
        </div>
        <HamburgerTrigger />

        {/* <div className="hidden minDesktop:block">
          <Button>Start Campaign</Button>
        </div> */}
      </div>

      <div className="mt-5 bg-white md:rounded-[0.5rem] md:p-4 md:shadow-lg minDesktop:p-6">
        <TransactionsDetailHeader campaign={campaign as CampaignProps} />
        <TransactionsDetail />
      </div>
    </>
  );
}
