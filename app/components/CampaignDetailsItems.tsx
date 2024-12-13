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
      className={`flex justify-between text-[0.52vw] fold:text-[0.68vw] minDesktop:gap-[2.6vw] minDesktop:text-[0.83vw] ${userType === "brand" ? "text-white" : "text-grayish"}`}
    >
      <div className="flex items-center gap-[0.1vw]">
        <div className="w-[0.16vw] ipadMiniAbove:w-[0.32vw]">{shapesIcon()}</div>
        <h6 className="font-medium">{campaign.type}</h6>
      </div>
      <div className="flex items-center gap-[0.1vw]">
        <div className="w-[0.16vw] ipadMiniAbove:w-[0.32vw]">{peopleIcon()}</div>
        <h6 className="font-medium">15 Influencers</h6>
      </div>
      <div className="flex items-center gap-[0.1vw]">
        <div className="w-[0.16vw] ipadMiniAbove:w-[0.32vw]">{timeIcon()}</div>
        <h6 className="font-medium">3 Weeks</h6>
      </div>
    </div>
  );
}
