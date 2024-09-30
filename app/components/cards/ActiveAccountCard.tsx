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
          <p className="text-blueDarker text-[16px]">@Olivia_Jacobs</p>
          <div className="flex gap-1">
          <p className="text-whiteDarker text-[14px] rounded">
            30.4k Followers 
          </p>
          <Badge className="p-[0px] w-[92px] h-[26px]"><p className="flex text-blueDarker text-[14px] font-normal gap-2">Audience{downArrow()}</p> </Badge>
          </div>
          
        </div>
      </div>
      <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
        <div>{linkIcon()}</div>
      </a>
    </div>
  );
}
