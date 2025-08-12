import Image from "next/image";
import React from "react";

import DownloadReceiptBtn from "@/components/buttons/DownloadReceiptBtn";
import { CampaignProps } from "@/types";

export default function BrandReciept({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className='rounded-2xl bg-[url("/images/financialOverviewBG.png")] bg-cover p-6 text-white'>
      <div className="flex justify-center border-b border-[#0A72BF] pb-6 minDesktop:justify-between">
        <p className="text-xl font-bold">Transaction Receipt</p>
        <div className="hidden minDesktop:block">
          <DownloadReceiptBtn />
        </div>
      </div>

      <div className="flex flex-col gap-4 border-b border-[#0A72BF] py-5 text-[11px] fold:text-[13px] minDesktop:text-xl">
        <div className="flex gap-2">
          <p>Transaction ID:</p>
          <p className="font-bold">GhJkLmNpQrStUvWxYzAbCdEf</p>
        </div>
        <div className="flex gap-2">
          <p>Transaction Method:</p>
          <p className="font-bold">Escrow</p>
        </div>
        <div className="flex gap-2">
          <p>Transaction Date:</p>
          <p className="font-bold">12th August, 2024</p>
        </div>
      </div>


      <div className="flex flex-col lg:gap-16 ipadPro:gap-4 mt-5">
       
       <div className="flex lg:flex-row flex-col justify-between items-start text-left w-full ipadPro:w-3/5 minDesktop:w-3/5 lg-gap-0 gap-10">
       <div className="flex flex-col gap-2">
          <p className="text-[16px]">Campaign Title</p>
          <p className="font-bold text-[25px]">{campaign.title}</p>
        </div>

        <div className="flex flex-col gap-2 minDesktop:pb-0 pb-6">
          <p className="text-[16px]">Total Amount</p>
          <p className="font-bold text-[25px]">$2,500.00</p>
        </div>

        <div className="hidden flex-col gap-2 minDesktop:flex lg:flex">
          <p className="text-[16px]">No of Influencers</p>
          <p className="font-bold text-[25px]">14</p>
        </div>
       </div>

        <div className="flex flex-row gap-20">
        <div className="minDesktop:flex flex-col gap-2 hidden lg:hidden">
            <p className="text-[16px]">Start Date:</p>
            <p className="font-bold text-[25px]">{campaign.date}</p>
          </div>
        <div className="hidden flex-col gap-2 minDesktop:flex">
          <p className="text-[16px]">End Date:</p>
          <p className="font-bold text-[25px]">{campaign.date}</p>
        </div>
        </div>

        {/* For mobile screens */}

        <div className="flex justify-between minDesktop:hidden ipadPro:w-1/3 ipadMini:w-1/3">
          <div className="flex flex-col gap-2">
            <p>Start Date:</p>
            <p className="font-bold">{campaign.date}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p>End Date:</p>
            <p className="font-bold">{campaign.date}</p>
          </div>
        </div>
      </div>

      <div className="minDesktop:hidden">
        <DownloadReceiptBtn />
      </div>

      <div className="flex gap-2 pt-4 minDesktop:items-center">
        <Image
          src="/images/caution.png"
          width={16}
          height={16}
          alt="Caution sign"
          className="h-[16px] w-[16px]"
        />
        <p className="text-center text-[10px] minDesktop:text-base">
          Need a Refund?{" "}
          <a href="" className="font-medium text-[#0D98FE]">
            Contact Us
          </a>{" "}
          and follow the Instructions to get a refund
        </p>
      </div>
    </div>
  );
}
