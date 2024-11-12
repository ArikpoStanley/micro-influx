import { CampaignTabDataProps } from "@/types";

export default function TableHeader({ tabData }: { tabData: CampaignTabDataProps }) {
  console.log(tabData);

  // Check if any item in tabData.data has a status of "ongoing", "rejected", or "submitted"
  // const isRevenue = tabData.data.some(
  //   (item) => ["ongoing", "rejected", ].includes(item.status?.toLowerCase())
  // );

  return (
    <div className="hidden px-10 mr-6 py-6 lg:flex flex-row justify-between rounded-t-2xl text-left font-medium text-primary">
      <p>Campaign Title</p>
      <p>Date</p>
      <p>Status</p>
      {/* <p className="minDesktop:pl-14">{isRevenue ? "Revenue" : "Campaign Fee"}</p> */}
      <p className="minDesktop:pl-14">Campaign Fee</p>
    </div>
  );
}
