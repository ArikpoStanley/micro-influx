import Image from "next/image";
import React from "react";

import { frontArrowIcon } from "../helpers/svgs";
import { CampaignShortcutProps } from "../types";

export default function CampaignShortcut({
  campaign,
}: {
  campaign: CampaignShortcutProps;
}) {
  return (
    <button className="mb-5 flex w-full justify-between">
      <div className="flex gap-1">
        <Image
          src={campaign.iconPath}
          width={24}
          height={24}
          alt="campaign icon"
        />
        <h6 className="max-w-11/12 truncate text-[13px] md:text-[16px]">
          {campaign.text}
        </h6>
      </div>
      {frontArrowIcon()}
    </button>
  );
}
