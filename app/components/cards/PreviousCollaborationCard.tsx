import React from "react";



import { linkIcon } from "@/helpers/svgs";

export default function PreviousCollaborationCard() {
  return (
    <div className="my-4 flex items-center justify-between minDesktop:my-6">
      <div className="flex items-center gap-2">
      <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
          <p className="text-[13px] minDesktop:text-base">
            Campaign Title
          </p>
        </a>
        
      </div>
      <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
        <div>{linkIcon()}</div>
      </a>
    </div>
  );
}
