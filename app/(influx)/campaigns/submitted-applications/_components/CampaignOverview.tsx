"use client";

import Image from "next/image";

import { Button } from "@/components/buttons";

import CampaignDropDownInfo from "./CampaignDropDownInfo";
import CampaignOverviewInfo from "./CampaignOverviewInfo";

interface CampaignOverviewProps {
  showFullInfo: boolean;
  setShowFullInfo: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CampaignOverview({
  showFullInfo,
  setShowFullInfo,
}: CampaignOverviewProps) {
  return (
    <div
      className={`rounded-2xl bg-[#053559] ${showFullInfo ? "bg-[url('/images/campaignInfoBcgSmall.svg')] bg-center bg-no-repeat md:bg-[url('/images/campaignInfoBcgBig.svg')]" : "bg-[url('/images/financialOverviewBG.png')]"} bg-cover p-4 text-white minDesktop:p-6`}
    >
      <div className="flex flex-col gap-6 md:flex-row md:justify-between">
        <div className="flex w-full items-center justify-between pb-[0.9375rem] md:border-b-0 md:pb-0">
          <Button className="w-max border border-white bg-transparent !px-3 !py-1 text-center font-sf !text-[0.75rem] font-medium hover:bg-transparent">
            Ongoing Campaign
          </Button>
          <Button
            rightIcon={
              <div
                className={`relative h-[1rem] w-[1rem] transform transition-transform duration-300 md:h-[1.5rem] md:w-[1.5rem] ${
                  !showFullInfo ? "rotate-180" : "rotate-0"
                }`}
              >
                {" "}
                <Image src="/svgs/ion_chevron-down-outline.svg" alt="" fill />
              </div>
            }
            onClick={() => setShowFullInfo((prev: boolean) => !prev)}
            className="w-max bg-transparent !px-1 !py-1 text-center font-sf !text-[0.75rem] font-normal hover:bg-transparent"
          >
            Show More Details
          </Button>
        </div>
      </div>

      {showFullInfo ? <CampaignDropDownInfo /> : <CampaignOverviewInfo />}

      <div
        className={`pt-4 ${!showFullInfo ? "maxDesktop:hidden maxDesktop:pt-0" : "hidden maxDesktop:block"} `}
      >
        {!showFullInfo ? (
          <Button className="bg-white text-base font-medium leading-[1.05rem] text-navyBlueNormal hover:bg-white">
            Pause Applications
          </Button>
        ) : (
          <div className="flex w-full justify-center maxDesktop:mt-4">
            {" "}
            <Button className="max-w-[30.5625rem] bg-error text-base font-medium leading-[1.05rem] text-white">
              Stop Campaign
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
