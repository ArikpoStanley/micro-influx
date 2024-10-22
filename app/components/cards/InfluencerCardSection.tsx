"use client";

import { useState } from "react";

import ViewSwitch from "../buttons/ViewSwitch";
import Badge from "../texts/Badge";
import InfluencerCard from "./InfluencerCard";
import InfluencerCardGrid from "./InfluencerCardGrid";

type View = "list" | "grid";

function InfluencerCardSection() {
  const [viewMode, setViewMode] = useState<View>("list");
  const handleViewModeChange = (newView: View) => {
    setViewMode(newView);
  };

  const advancedFilters = [
    {
      name: "Category",
      description: "All",
    },
    {
      name: "Location",
      description: "World Wide",
    },
  ];

  return (
    <>
      <div className="my-4 flex items-center justify-between">
        <div className="flex flex-col gap-4 px-4 md:flex-row md:items-center">
          <p className="text-base font-normal text-blueDarker">
            Advance Filter:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {advancedFilters.map((item, idx) => (
              <Badge key={idx} className="text-sm md:text-base">
                {item.name}: {item.description}
              </Badge>
            ))}
          </div>
        </div>
        <ViewSwitch toggleView={handleViewModeChange} />
      </div>

      <div
        className={`${viewMode === "grid" ? "grid-cols-2 md:grid md:grid-cols-2 2xl:grid-cols-3" : "flex-col md:flex"} hidden gap-4`}
      >
        {Array(5)
          .fill(0)
          .map((item, idx) =>
            viewMode === "grid" ? (
              <InfluencerCardGrid key={idx} />
            ) : (
              <InfluencerCard key={idx} />
            )
          )}
      </div>

      {/* mobile screen */}
      <div className="mt-4 flex flex-col md:hidden">
        <div className="mt-4">
          {Array(5)
            .fill(0)
            .map((item, idx) => (
              <InfluencerCardGrid key={idx} />
            ))}
        </div>
      </div>
    </>
  );
}

export default InfluencerCardSection;
