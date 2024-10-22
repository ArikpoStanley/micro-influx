import React from "react";

import { downArrow, instagramIcon, linkIcon } from "@/helpers/svgs";

import Badge from "../texts/Badge";

export default function ActiveAccountCard() {
  return (
    <div className="my-4 flex items-center justify-between minDesktop:my-6">
      <div className="flex items-center gap-2">
        {instagramIcon()}
        <div>
          {" "}
          <p className="text-[16px] text-blueDarker">@Olivia_Jacobs</p>
          <div className="flex gap-1">
            <p className="rounded text-[14px] text-whiteDarker">
              30.4k Followers
            </p>
            <Badge className="h-[26px] w-[92px] p-[0px]">
              <p className="flex gap-2 text-[14px] font-normal text-blueDarker">
                Audience{downArrow()}
              </p>{" "}
            </Badge>
          </div>
        </div>
      </div>
      <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
        <div>{linkIcon()}</div>
      </a>
    </div>
  );
}
