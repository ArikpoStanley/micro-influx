import { Heading } from "@/components/texts";

import CampaignDraft from "../campaign-draft";

function CampaignDraftTable() {
  return (
    <div className="rounded-t-2xl bg-white px-6">
      <div className="py-4">
        <Heading className="text-base font-medium">Campaign Title</Heading>
      </div>
      {Array(100)
        .fill("")
        .map((idx) => (
          <CampaignDraft key={idx} />
        ))}
    </div>
  );
}

export default CampaignDraftTable;
