import Image from "next/image";
import React from "react";

import CampaignChannels from "@/components/CampaignChannels";
import { Button } from "@/components/buttons";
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

export default function CampaignCardGrid({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className="mt-4 rounded-2xl bg-white p-4 shadow-md">
      <div className="grid grid-cols-2 items-start justify-between">
        <div className="flex items-center gap-2">
          <Image
            height={40}
            width={40}
            src={campaign.image}
            alt={campaign.title}
          />
          <div>
            <h5 className="text-base font-bold text-blueDarker">
              {campaign.title}
            </h5>
            <div className="flex min-w-[270px] items-center gap-2 font-medium text-[#595959]">
              <p className="text-sm">{campaign.brand}</p>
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
        <CampaignChannels />
      </div>
      <div className="flex items-center justify-between">
        <div className="text-blueDarker">
          <p className="text-sm font-medium">Budget</p>
          <p className="text-xl font-bold">{campaign.budget}</p>
        </div>

        <Button className="h-[46px] w-[144px] text-sm font-bold">
          Apply Now
        </Button>
      </div>
    </div>
  );
}
