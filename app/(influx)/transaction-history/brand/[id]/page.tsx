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
import useGoBack from "@/hooks/useGoBack";
import { CampaignProps } from "@/types";

import BrandDetailCard from "../components/BrandDetailCard";
import BrandDetailCardHeader from "../components/BrandDetailCardHeader";
import BrandDetailPageBody from "../components/BrandDetailPageBody";
import BrandDetailPageHeader from "../components/BrandDetailPageHeader";
import BrandReciept from "../components/BrandReceipt";

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

/* eslint-disable @next/next/no-img-element */

export default function BrandDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find(
    (campaign: CampaignProps) => campaign.id === +id
  );
  const goBack = useGoBack();

  const chatHeaderData = {
    influencerName: "Influencer's Name",
    niche: "Niche / Category",
    image: "/images/campaign1.png",
    price: "$3,500",
  };

  const brandfooterData = {
    influencer: "Hired Influencers",
    influencerNumber: "3 Influencers",
  };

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
          <h4 className="hidden texBrandReceiptt-2xl font-medium text-primary minDesktop:block">
            Transaction History /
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
        <div className="mt-4 ">
          {campaign.status.toLowerCase() === "completed" && (
            <BrandReciept campaign={campaign} />
          )}
          <div className="mt-5 rounded-t-2xl minDesktop:p-6 minDesktop:shadow-lg bg-white p-3 lg:p-6">
            <BrandDetailPageHeader campaign={campaign} />
            <BrandDetailPageBody />
          </div>
        </div>
      )}
      <div className="flex flex-col gap-8 ">
        <div className="mt-4">
          <BrandDetailCardHeader data={brandfooterData} />
        </div>
        <div>
          <BrandDetailCard data={chatHeaderData} />
        </div>
        <div>
          <BrandDetailCard data={chatHeaderData} />
        </div>
        <div>
          <BrandDetailCard data={chatHeaderData} />
        </div>
      </div>
    </>
  );
}
