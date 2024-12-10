"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import HamburgerTrigger from "@/components/HamburgerTrigger";
import { Button } from "@/components/buttons";
import { tailedBackArrow, tailedBackArrowSm } from "@/helpers/svgs";

import ApplicationDetails from "../../_components/ApplicationDetails";

const campaign = {
  status: "Approved Applications",
  title: "TechGuru Tech Review Series",
};

export default function ApprovedApplications() {
  const [applicationState, setApplicationState] = useState<
    "started" | "paused"
  >("paused");

  const router = useRouter();

  const handleToggleApplicationState = () =>
    setApplicationState((prev) => {
      if (prev === "paused") return "started";
      return "paused";
    });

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
            {campaign?.status}
            <span className="pl-1 minDesktop:hidden maxDesktop:inline-flex">
              {" "}
              /
            </span>
          </h4>
          <span className="text-[1.25rem] font-normal leading-[2rem] text-blueDarker minDesktop:hidden maxDesktop:block">
            {campaign?.title}
          </span>
        </div>
        <HamburgerTrigger />

        <div className="hidden w-max items-center gap-2 minDesktop:flex">
          <div className="hidden font-sf text-base font-medium leading-[1.6rem] text-[#053559] maxDesktop:block">
            10 Approved Applications
          </div>
          <Button className="w-max" onClick={handleToggleApplicationState}>
            {applicationState === "paused"
              ? "Start Campaign"
              : "Pause Campaign"}
          </Button>
        </div>
      </div>

      <div className="mt-[0.625rem] minDesktop:mt-0 minDesktop:hidden">
        <Button onClick={handleToggleApplicationState}>
          {applicationState === "paused" ? "Start Campaign" : "Pause Campaign"}
        </Button>
      </div>

      <ApplicationDetails
        isApplicationsSubmitted={true}
        isApproved={true}
        applicationState={applicationState}
      />
    </>
  );
}
