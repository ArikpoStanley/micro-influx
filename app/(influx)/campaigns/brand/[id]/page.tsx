/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";

import SquareButton from "@/components/buttons/OpenMessageBtn";
import { Campaigns } from "@/data/dummyDatas";
import {
  hamburgerMenu,
  tailedBackArrow,
  tailedBackArrowSm,
} from "@/helpers/svgs";
import { CampaignProps } from "@/types";

import CampaignDetailPageHeader from "../../components/CampaignDetailPageHeader";
import CampaignReciept from "../../components/CampaignReciept";
import BrandExploreCampaignsSection from "../components/BrandExploreCampaignsSection";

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
          <a className="minDesktop:hidden" href="/campaigns/brand">
            {tailedBackArrowSm()}
          </a>
          <a className="hidden minDesktop:block" href="/campaigns/brand">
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
              text="Start Campaign"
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
          <div className="mt-5 flex flex-col gap-4 rounded-t-2xl">
            <CampaignDetailPageHeader campaign={campaign} userType="brand" />
            {/* <BrandExploreHeader /> */}
            <BrandExploreCampaignsSection />
          </div>
        </div>
      )}
    </>
  );
}
