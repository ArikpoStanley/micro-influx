import { CampaignTabDataProps } from "@/types";

export default function TableHeader({ tabData }: { tabData: CampaignTabDataProps }) {
  const isRevenue = tabData.data.some(
    (item) => ["completed", ].includes(item.status?.toLowerCase())
  );

  return (
    <div className="hidden px-10 mr-1 py-6 lg:flex flex-row justify-between rounded-t-2xl text-left font-medium text-primary">
      <p>Campaign Title</p>
      <p>Date</p>
      <p>Status</p>
      <p className={`minDesktop:pl-14 ${isRevenue? "mr-16" : ""}`}>{isRevenue ? "Revenue" : "Campaign Fee"}</p>
    </div>
  );
}