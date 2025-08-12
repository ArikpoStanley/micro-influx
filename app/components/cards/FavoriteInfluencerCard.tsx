import React from "react";

import { Image } from "antd";

import { activeBookmarkIcon } from "@/helpers/svgs";

export default function FavoriteInfluencerCard() {
  return (
    <div className="my-4 flex items-center justify-between minDesktop:my-6">
      <div className="flex items-center gap-2">
        <Image
          src="/images/oliviaDp.png"
          height={32}
          width={32}
          alt="Influencer display"
        />
        <p className="text-navyBlueNormal">Influencer’s Name</p>
      </div>
      <div>{activeBookmarkIcon()}</div>
    </div>
  );
}
