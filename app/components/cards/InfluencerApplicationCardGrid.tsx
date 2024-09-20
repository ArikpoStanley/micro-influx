import Image from "next/image";
import React from "react";

import { cashIcon, crownIcon, dot, linkIcon } from "@/helpers/svgs";

export default function InfluencerApplicationCardGrid() {
  return (
    <div className="relative mt-4 h-[290px] rounded-2xl p-6 shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Image
            height={40}
            width={40}
            src="/images/oliviaDp.png"
            alt="Influencer DP"
          />
          <div>
            <h5 className="font-bold text-primary">Mike Rock</h5>
            <div className="flex min-w-[270px] items-center gap-2 font-medium text-[#595959]">
              <p className="text-[13px]">Guitar / Music</p>
              <div className="text-black">{dot()}</div>
              <p className="text-[13px]">3 hours ago</p>
            </div>
          </div>
        </div>
        <button className="absolute right-6 text-[13px] text-primary">
          {linkIcon()}
        </button>
        {/* <div className='flex items-center gap-1'>
                    
                </div> */}
      </div>
      <div className="mb-4 mt-6 flex items-center justify-between font-bold text-navyBlueNormal">
        <div className="flex items-center gap-2">
          <div>{cashIcon()}</div>
          <p>$3500</p>
        </div>

        <div className="flex items-center gap-2 text-[13px] font-medium">
          <div>{crownIcon()}</div>
          <p>91% Job success</p>
        </div>
      </div>
      <p className="my-3 text-[13px] font-medium text-navyBlueNormal">
        <span className="font-bold text-primary">My Bio:</span> sit lectus
        feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem.
        Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat ipsum
        volutpat arcu est nam tristique. Eget in faucibus massa morbi ornare.
        Lectus nullam tristique.
      </p>
    </div>
  );
}
