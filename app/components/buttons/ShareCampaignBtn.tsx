import React from "react";

import { shareIcon } from "@/helpers/svgs";

type Props = {
  userType?: string;
};

export default function ShareCampaignBtn(props: Props) {
  return (
    <button
      className={`${props.userType === "brand" ? "bg-white text-primary" : "bg-primary text-white"} flex items-center gap-1 rounded-md px-3 py-2 text-[10px] font-medium`}
    >
      <p>Share Campaign Link</p>
      <div>{shareIcon()}</div>
    </button>
  );
}
