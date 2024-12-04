"use client";

import { useState } from "react";

import { Button } from "@/components/buttons";
import {
  hamburgerMenu,
  tailedBackArrow,
  tailedBackArrowSm,
} from "@/helpers/svgs";

import ApplicationDetails from "../_components/ApplicationDetails";
import CampaignOverview from "../_components/CampaignOverview";

const campaign = {
  status: "Ongoing",
  title: "TechGuru Tech Review Series",
};

export default function SubmittedApplications() {
  const [showFullInfo, setShowFullInfo] = useState(false);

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
          <h4 className="hidden text-2xl font-medium text-primary md:block">
            {campaign?.status} Campaigns /
          </h4>
          <span className="text-lg font-normal text-blueDarker">
            {campaign?.title}
          </span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>

        <div className="hidden maxDesktop:block">
          <Button>Pause Application</Button>
        </div>
      </div>

      <div className="my-[1rem] md:my-[1.625rem]">
        <CampaignOverview
          setShowFullInfo={setShowFullInfo}
          showFullInfo={showFullInfo}
        />
      </div>

      <ApplicationDetails isApplicationsSubmitted={true} />
    </>
  );
}
