import Image from "next/image";
import React from "react";

import CampaignChannels from "@/components/CampaignChannels";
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

export default function CampaignCardList({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className="my-4 hidden rounded-2xl bg-white p-6 shadow-md minDesktop:block">
      <div className="flex items-start justify-between">
        <div className="flex items-center">
          <Image
            height={64}
            width={64}
            src={campaign.image}
            alt={campaign.title}
          />
          <div>
            <h5 className="text-xl font-bold text-primary">{campaign.title}</h5>

            <div className="font-base flex items-center gap-2 font-medium text-whiteDarker">
              <p>{campaign.brand}</p>
              <div className="text-black">{dot()}</div>
              <p>{campaign.type}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-[13px] text-navyBlueNormal">
            Posted {campaign.posted}
          </p>
          {campaign.bookmarked ? activeBookmarkIcon() : inactiveBookmarkIcon()}
        </div>
      </div>
      <p className="my-6 text-[16px] text-navyBlueNormal">
        {campaign.description}
      </p>
      <div className="flex justify-between">
        <div>
          <p className="mb-1 font-medium text-primary">Channels</p>
          <CampaignChannels />
        </div>

        <div className="text-primary">
          <p className="mb-1 font-medium">Budget</p>
          <h2 className="text-2xl font-bold">{campaign.budget}</h2>
        </div>

        <button className="rounded-lg bg-primary px-12 py-3 font-bold text-white">
          Apply Now
        </button>
      </div>
    </div>
  );
}
