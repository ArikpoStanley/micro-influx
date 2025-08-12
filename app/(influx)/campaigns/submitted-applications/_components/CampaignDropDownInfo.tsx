import { Button } from "@/components/buttons";

import CampaignOverviewInfo from "./CampaignOverviewInfo";
import TransactionsDetail from "./TransactionsDetails";

export default function CampaignDropDownInfo() {
  return (
    <>
      <CampaignOverviewInfo />
      <div className="mb-6 border-b-[0.5px] border-b-[#BFBFBF] py-4">
        <Button className="block bg-white text-base font-medium leading-[1.05rem] text-navyBlueNormal hover:bg-white maxDesktop:hidden">
          Start Campaign
        </Button>
      </div>
      <TransactionsDetail isDropDownInfo={true} />
    </>
  );
}
