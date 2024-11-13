import React from "react";

import FavoriteInfluencerCard from "@/components/cards/FavoriteInfluencerCard";
import { linkIcon } from "@/helpers/svgs";

export default function FavouriteInfluencersSection() {
  return (
    <div className="col-span-1 -mx-5 my-2 bg-white px-6 minDesktop:mx-0 minDesktop:rounded-2xl minDesktop:py-4 minDesktop:shadow">
      <div className="mb-6 flex items-center justify-between border-b py-4">
        <h1 className="font-medium text-primary minDesktop:text-xl">
          Favorite Influencers
        </h1>
        <a className="flex items-center gap-2 text-[#0D98FE]" href="#">
          <div>{linkIcon()}</div>
        </a>
      </div>
      {[0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12].map((item: number) => (
        <FavoriteInfluencerCard key={item} />
      ))}
    </div>
  );
}
