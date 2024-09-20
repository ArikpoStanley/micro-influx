import React from "react";

import Button from "@/components/buttons/Button";
import Badge from "@/components/texts/Badge";

import CustomLink from "../texts/CustomLink";

function CampaignOverviewCard() {
  const campaignDetails = [
    {
      number: 123,
      detail: "Active",
    },
    {
      number: 20,
      detail: "Under Review",
    },
    {
      number: 395,
      detail: "Completed",
    },
    {
      number: 65,
      detail: "Deleted",
    },
  ];
  return (
    <div className="rounded-[16px] bg-white p-6 text-blueDarker shadow-sm">
      <div className="mb-6 flex justify-between border-b py-4">
        <p className="text-xl font-medium">My Campaigns Overview</p>
        <CustomLink href={"/campaigns/brand"}>View all campaigns</CustomLink>
      </div>
      <div className="flex">
        <div className="w-1/2 border-r">
          <p className="text-2xl font-medium">TechGuru Tech Review Series</p>
          <div className="mb-2 flex items-center text-xl font-normal text-whiteDarker">
            <p>Product Review</p>
            <span className="mx-2 h-1 w-1 rounded-full bg-blueDarker"></span>
            <p>3 hrs ago</p>
          </div>
          <Badge className="w-1/2 px-4 py-[10px] text-sm" variant="blueDarker">
            437 Submitted Applications
          </Badge>
        </div>
        <div className="flex w-1/2 flex-col">
          <div className="flex justify-end">
            <Badge className="w-[45%] px-1 py-2">638 campaigns in total</Badge>
          </div>
          <div className="mt-9 flex justify-end">
            {campaignDetails.map((item, idx) => (
              <div key={idx} className="mr-4 flex flex-col items-center">
                <p className="text-2xl font-medium">{item.number}</p>
                <p className="text-base font-normal">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampaignOverviewCard;
