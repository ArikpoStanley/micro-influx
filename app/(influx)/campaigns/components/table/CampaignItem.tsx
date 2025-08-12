import { CampaignProps, CampaignTabDataProps } from "@/types";

import CampaignItemMobile from "./CampaignItemMobile";
import TableColumn from "./TableColumn";
import TableHeader from "./TableHeader";

export default function CampaignItem({
  tabData,
}: {
  tabData: CampaignTabDataProps;
}) {
  return (
    <div className="w-full rounded-2xl bg-white">
      <TableHeader tabData={tabData} />
      <div>
        {tabData?.data?.map((data: CampaignProps, index: number) => {
          return (
            <div key={index}>
              <TableColumn data={data} headers={tabData.headers} />
              <CampaignItemMobile data={data} headers={tabData.headers} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
