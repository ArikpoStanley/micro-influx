import React from "react";

import Badge from "@/components/texts/Badge";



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
    <div className="rounded-[16px] bg-white lg:p-5 p-2 text-blueDarker lg:shadow-sm overflow-x-hidden">
      
      <div className="mb-6 flex justify-between border-b py-4 overflow-x-hidden">
        <p className="text-xl font-medium flex gap-1">My Campaigns <span className="lg:block hidden">Overview</span></p>
        <div className="flex gap-2 items-center justify-between text-base font-normal text-[#0D98FE]">
        <a href="#">View all campaigns</a>
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11 6V11.75C11 11.9142 10.9677 12.0767 10.9048 12.2284C10.842 12.38 10.75 12.5178 10.6339 12.6339C10.5178 12.75 10.38 12.842 10.2284 12.9048C10.0767 12.9677 9.91415 13 9.75 13H2.25C1.91848 13 1.60054 12.8683 1.36612 12.6339C1.1317 12.3995 1 12.0815 1 11.75V4.25C1 3.91848 1.1317 3.60054 1.36612 3.36612C1.60054 3.1317 1.91848 3 2.25 3H7.48375M9.5 1H13V4.5M6 8L12.75 1.25"
      stroke="#0D98FE"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</div>
      </div>

      <Badge className="lg:px-4 sm:px-2 md:px-1 mb-5 relative py-[10px] text-[16px] font-medium lg:hidden inline-block " variant="blueDarker">
            437 Submitted Application
          </Badge>
      <div className="flex lg:flex-row flex-col">
        <div className="lg:w-1/2 w-full lg:border-r border-0">
       
          <p className="text-2xl font-medium">TechGuru Tech Review Series</p>
          <div className="mb-2 flex items-center text-xl font-normal text-whiteDarker">
            <p>Product Review</p>
            <span className="mx-2 h-1 w-1 rounded-full bg-blueDarker"></span>
            <p>3 hrs ago</p>
          </div>
          <Badge className="px-4 py-[10px] text-[16px] font-medium lg:inline-block hidden" variant="blueDarker">
            437 Submitted Applications
          </Badge>
        </div>
        <div className="lg:w-1/2 w-full flex-col lg:mt-o mt-10 lg:bg-white bg-[#E7F5FF] l:p-0 p-4 lg:rounded-none rounded-2xl">
          <div className="flex justify-end">
            <Badge className=" px-2 py-2 w-full font-medium justify-center lg:w-48 bg-[#DBF0FF]">638 campaigns in total</Badge>
          </div>
          <div className="mt-9 flex justify-center ipadPro:gap-6 lg:gap-16 lg:justify-end">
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
