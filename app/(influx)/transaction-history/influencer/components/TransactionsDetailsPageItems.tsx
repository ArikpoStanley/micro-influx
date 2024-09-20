import React from "react";

import {
  peopleIcon,
  shapesIcon,
  shareIcon,
  tailedBackArrow,
  timeIcon,
} from "@/helpers/svgs";
import { CampaignProps } from "@/types";

export default function TransactionsDetailsItems({
  campaign,
}: {
  campaign: CampaignProps;
}) {
  return (
    <div className="flex justify-between text-[10px] fold:text-[13px] minDesktop:gap-10 minDesktop:text-[16px]">
      <div className="flex items-center gap-2 text-grayish">
        <div>{shapesIcon()}</div>
        <h6 className="font-medium">{campaign.type}</h6>
      </div>
      <div className="flex items-center gap-2 text-grayish">
        <div>{peopleIcon()}</div>
        <h6 className="font-medium">15 Influencers</h6>
      </div>
      <div className="flex items-center gap-2 text-grayish">
        <div>{timeIcon()}</div>
        <h6 className="font-medium">3 Weeks</h6>
      </div>
    </div>
  );
}
