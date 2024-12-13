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
      className={`flex justify-between text-[2.08vw] px-[0.21vw] lg:gap-[2.08vw]  ${
        userType === "brand" ? "text-white" : "text-grayish"
      }`}
    >
      <div className="flex items-center gap-[0.42vw]">
        <div className="w-[1.62vw] ">{shapesIcon()}</div>
        <h6 className="font-medium lg:text-white md:text-white text-primary xl:text-[1.26vw]">{campaign.type}</h6>
      </div>
      <div className="flex items-center gap-[0.42vw]">
        <div className="w-[1.62vw] ">{peopleIcon()}</div>
        <h6 className="font-medium lg:text-white md:text-white text-primary xl:text-[1.26vw]">15 Influencers</h6>
      </div>
      <div className="flex items-center gap-[0.42vw]">
        <div className="w-[1.62vw]">{timeIcon()}</div>
        <h6 className="font-medium lg:text-white md:text-white text-primary xl:text-[1.26vw]">3 Weeks</h6>
      </div>
    </div>
  );
}
