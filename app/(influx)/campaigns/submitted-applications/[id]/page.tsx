"use client";

import { Button } from "@/components/buttons";
import {
  hamburgerMenu,
  tailedBackArrow,
  tailedBackArrowSm,
} from "@/helpers/svgs";

import ApplicationDetails from "../_components/ApplicationDetails";
import CampaignInfo from "../_components/CampaignInfo";

const campaign = {
  status: "Ongoing",
  title: "TechGuru Tech Review Series",
};

export default function SubmittedApplications() {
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
          <span className="text-lg font-normal text-blueDarker">
            {campaign?.title}
          </span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>

        <div className="hidden minDesktop:block">
          <Button>Start Campaign</Button>
        </div>
      </div>

      <div className="my-[1rem] md:my-[1.625rem]">
        <CampaignInfo />
      </div>

      <ApplicationDetails isApplicationsSubmitted={true} />
    </>
  );
}
