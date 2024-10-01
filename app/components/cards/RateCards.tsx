import React from "react";

import { instagramIcon } from "@/helpers/svgs";

export default function RateCard() {
  return (
    <div className="flex flex-col gap-4 minDesktop:max-w-[187px]rounded-lg border-[0.5px] rounded-lg border-blueDarker p-4">
      <div className="flex gap-2">
        {instagramIcon()}
        <h1 className="text-[14px] font-bold text-blueDarker">
          Instagram Rates
        </h1>
      </div>
      <div className=" flex flex-col gap-2">
        <div className="flex items-center gap-2 justify-between">
          <p className="text-[14px] font-normal text-navyBlueNormal">
            Post Image
          </p>{" "}
          <p className="text-[14px] font-medium text-blueDarker">$100</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-normal text-navyBlueNormal">
            Story
          </p>{" "}
          <p className="text-[14px] font-medium text-blueDarker">$100</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-normal text-navyBlueNormal">
            Reel/Video
          </p>{" "}
          <p className="text-[14px] font-medium text-blueDarker">$100</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-normal text-navyBlueNormal">
            Link in Bio
          </p>{" "}
          <p className="text-[14px] font-medium text-blueDarker">$100</p>
        </div>
      </div>
    </div>
  );
}
