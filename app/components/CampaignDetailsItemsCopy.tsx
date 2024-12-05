import { peopleIcon, shapesIcon, timeIcon } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

export default function CampaignDetailsItems({
  campaign,
  userType,
}: {
  campaign: CampaignProps;
  userType?: "brand" | "influencer";
}) {
  return (
    <div
      className={`flex justify-between text-[10px] px-1 fold:text-[13px] minDesktop:gap-28 minDesktop:text-base ${userType === "brand" ? "text-white" : "text-grayish"}`}
    >
      <div className="flex items-center gap-2">
        <div className="w-3 ipadMiniAbove:w-6">{shapesIcon()}</div>
        <h6 className="font-medium lg:text-white md:text-white text-primary">{campaign.type}</h6>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 ipadMiniAbove:w-6">{peopleIcon()}</div>
        <h6 className="font-medium lg:text-white md:text-white text-primary">15 Influencers</h6>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 ipadMiniAbove:w-6">{timeIcon()}</div>
        <h6 className="font-medium lg:text-white md:text-white text-primary">3 Weeks</h6>
      </div>
    </div>
  );
}
