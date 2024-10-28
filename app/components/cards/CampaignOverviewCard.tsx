import React from "react";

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
    <div className="rounded-[16px] bg-white lg:p-6 p-2 text-blueDarker lg:shadow-sm overflow-x-hidden">
      <div className="mb-6 flex justify-between border-b py-4">
        <p className="text-xl font-medium flex gap-1">My Campaigns <span className="lg:block hidden">Overview</span></p>
        <CustomLink href={"/campaigns/brand"}>View all campaigns</CustomLink>
      </div>
      <div className="flex lg:flex-row flex-col">
        <div className="lg:w-1/2 w-full lg:border-r border-0">
          <p className="text-2xl font-medium">TechGuru Tech Review Series</p>
          <div className="mb-2 flex items-center text-xl font-normal text-whiteDarker">
            <p>Product Review</p>
            <span className="mx-2 h-1 w-1 rounded-full bg-blueDarker"></span>
            <p>3 hrs ago</p>
          </div>
          <Badge className="px-4 py-[10px] text-[16px] font-medium" variant="blueDarker">
            437 Submitted Applications
          </Badge>
        </div>
        <div className="lg:w-1/2 w-full flex-col lg:mt-o mt-10 lg:bg-white bg-[#E7F5FF] l:p-0 p-4 lg:rounded-none rounded-2xl">
          <div className="flex justify-end">
            <Badge className=" px-2 py-2 w-full font-medium justify-center lg:w-48 bg-[#DBF0FF]">638 campaigns in total</Badge>
          </div>
          <div className="mt-9 flex justify-center lg:justify-end">
            {campaignDetails.map((item, idx) => (
              <div key={idx} className="mr-4 flex flex-col items-center">
                <p className="text-2xl font-medium">{item.number}</p>
                <p className="lg:text-base text-[10px] font-normal">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampaignOverviewCard;
