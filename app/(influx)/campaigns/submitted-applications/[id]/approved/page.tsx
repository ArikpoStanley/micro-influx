import { Button } from "@/components/buttons";
import {
  hamburgerMenu,
  tailedBackArrow,
  tailedBackArrowSm,
} from "@/helpers/svgs";

import ApplicationDetails from "../../_components/ApplicationDetails";

const campaign = {
  status: "Approved Applications",
  title: "TechGuru Tech Review Series",
};

export default function ApprovedApplications() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a
            className="minDesktop:hidden"
            href="/campaigns/submitted-applications/1"
          >
            {tailedBackArrowSm()}
          </a>
          <a
            className="hidden minDesktop:block"
            href="/campaigns/submitted-applications/1"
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
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>

        <div className="hidden w-max items-center gap-2 minDesktop:flex">
          <div className="hidden font-sf text-base font-medium leading-[1.6rem] text-[#053559] maxDesktop:block">
            10 Approved Applications
          </div>
          <Button className="w-max">Pause Applications</Button>
        </div>
      </div>

      <div className="mt-[0.625rem] minDesktop:mt-0 minDesktop:hidden">
        <Button>Pause Applications</Button>
      </div>

      <ApplicationDetails isApplicationsSubmitted={true} isApproved={true} />
    </>
  );
}
