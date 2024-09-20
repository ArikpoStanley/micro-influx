import Image from "next/image";
import React from "react";

import {
  activeBookmarkIcon,
  dot,
  facebookIcon,
  inactiveBookmarkIcon,
  instagramIcon,
  tiktokIcon,
  twitterIcon,
  youtubeIcon,
} from "@/helpers/svgs";
import { CampaignProps } from "@/types";

export default function CampaignCardMobile({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className="mt-4 border-b bg-white p-2 minDesktop:hidden">
      <div className="grid grid-cols-2 items-start justify-between">
        <div className="flex items-center gap-2">
          <Image
            height={40}
            width={40}
            src={campaign.image}
            alt={campaign.title}
          />
          <div>
            <h5 className="font-bold text-primary">{campaign.title}</h5>
            <div className="flex min-w-[270px] items-center gap-2 font-medium text-[#595959]">
              <p className="text-[13px]">{campaign.brand}</p>
              <div className="text-black">{dot()}</div>
              <p className="text-[13px]">{campaign.type}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <p className="ml-auto text-[10px] text-navyBlueNormal">
            Posted {campaign.posted}
          </p>
          {campaign.bookmarked ? activeBookmarkIcon() : inactiveBookmarkIcon()}
        </div>
      </div>
      <p className="my-3 text-[13px] font-medium text-navyBlueNormal">
        {campaign.description.slice(0, 100)}
      </p>
      <div className="mb-3">
        <p className="mb-1 text-[13px] font-medium text-primary">Channels</p>
        <div className="flex items-center gap-2">
          {instagramIcon()}
          {tiktokIcon()}
          {youtubeIcon()}
          {twitterIcon()}
          {facebookIcon()}
          <p className="text-[13px] text-primary">+ 2 more</p>
        </div>
      </div>
      <div className="flex justify-between">
        <div className="text-primary">
          <p className="mb-1 text-[13px] font-medium">Budget</p>
          <h2 className="text-xl font-bold">{campaign.budget}</h2>
        </div>

        <button className="rounded-lg bg-primary px-6 py-3 text-[13px] font-bold text-white">
          Apply Now
        </button>
      </div>
    </div>
  );
}
