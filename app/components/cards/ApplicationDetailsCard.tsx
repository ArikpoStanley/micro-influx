"use client";

import ViewSwitch from "../buttons/ViewSwitch";
import InfluencerCard from "./InfluencerCard";
import InfluencerCardGrid from "./InfluencerCardGrid";

type View = "list" | "grid";

interface ApplicationDetailsCardProps {
  viewMode: View;
  toggleView: (newView: View) => void;
  isApplicationsSubmitted: boolean;
  isApproved?: boolean;
  applicationState?: "started" | "paused";
}

function ApplicationDetailsCard({
  viewMode,
  toggleView,
  isApplicationsSubmitted = false,
  isApproved = false,
  applicationState,
}: ApplicationDetailsCardProps) {
  return (
    <>
      <div
        className={`my-4 ${!isApplicationsSubmitted ? "flex" : "hidden"} items-center justify-end`}
      >
        <ViewSwitch toggleView={toggleView} />
      </div>

      <div
        className={`${
          viewMode === "grid"
            ? "grid-cols-2 gap-4 md:grid md:grid-cols-2 2xl:grid-cols-4 maxDesktop:grid-cols-3 ultraWide:grid-cols-4"
            : "flex-col rounded-2xl md:flex"
        } hidden ${isApplicationsSubmitted && viewMode !== "grid" ? "bg-white shadow [&>*:not(:last-child)]:border-b-[0.5px] [&>*]:mx-auto [&>*]:w-[96%] [&>*]:border-[#BFBFBF] [&>*]:py-6" : ""}`}
      >
        {Array(5)
          .fill(0)
          .map((_, idx) =>
            viewMode === "grid" ? (
              <InfluencerCardGrid
                applicationState={applicationState}
                isApproved={isApproved}
                key={idx}
                isApplicationsSubmitted={isApplicationsSubmitted}
              />
            ) : (
              <InfluencerCard
                applicationState={applicationState}
                isApproved={isApproved}
                key={idx}
                isApplicationsSubmitted={isApplicationsSubmitted}
              />
            )
          )}
      </div>

      {/* mobile screen */}
      <div className="mt-4 flex flex-col md:hidden">
        <div className="mt-4">
          {Array(5)
            .fill(0)
            .map((_, idx) => (
              <InfluencerCardGrid
                applicationState={applicationState}
                isApproved={isApproved}
                key={idx}
                isApplicationsSubmitted={isApplicationsSubmitted}
              />
            ))}
        </div>
      </div>
    </>
  );
}

export default ApplicationDetailsCard;
