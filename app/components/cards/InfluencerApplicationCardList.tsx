import Image from "next/image";
import React from "react";

import {
  cashIcon,
  crownIcon,
  dot,
  linkIcon,
  locatonIcon,
} from "@/helpers/svgs";

export default function InfluencerApplicationCardList() {
  return (
    <div className="hidden px-6 pt-6 minDesktop:block">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Image
            height={48}
            width={48}
            src="/images/oliviaDp.png"
            alt="Influencer DP"
          />
          <div>
            <h5 className="text-xl font-bold text-primary">Mike Rock</h5>
            <div className="flex items-center gap-2 font-medium text-[#595959]">
              <p>Guitar / Music</p>
              <div className="text-black">{dot()}</div>
              <p>Submitted 3 hours ago</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-[13px] text-primary">
            {linkIcon(24, 24)}
          </button>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between font-bold text-navyBlueNormal">
        <div className="flex items-center gap-2">
          <div>{cashIcon()}</div>

          <p>$3,500</p>
        </div>

        <div className="flex items-center gap-2">
          <div>{crownIcon()}</div>
          <p>91% Job success</p>
        </div>

        <div className="flex items-center gap-2">
          <div>{locatonIcon()}</div>
          <p>Abuja, Nigeria</p>
        </div>
      </div>
      <p className="my-6 text-navyBlueNormal">
        <span className="font-bold text-primary">My Bio:</span> sit lectus
        feugiat. Sed ultrices duis interdum at odio suspendisse id metus sem.
        Senectus eu faucibus egestas faucibus dolor tortor ante. Consequat ipsum
        volutpat arcu est nam tristique. Eget in faucibus massa morbi ornare.
        Lectus justo id laoreet felis nullam tristique.{" "}
      </p>
      <hr />
    </div>
  );
}
