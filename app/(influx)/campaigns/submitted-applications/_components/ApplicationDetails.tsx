"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import CategoryDropdownBtn from "@/components/CategoryDropdownBtn";
import SearchInputWithResultsDropdown from "@/components/SearchInputWithResultsDropdown";
import { Button } from "@/components/buttons";
import FilterBtn from "@/components/buttons/FilterBtn";
import ApplicationDetailsCard from "@/components/cards/ApplicationDetailsCard";
import { gridIcon, tilesIcon } from "@/helpers/svgs";
import { ViewOptions } from "@/stores/dashboardSlice";
import { useGlobalStore } from "@/stores/globalStore";

interface ApplicationDetailsProps {
  isApplicationsSubmitted?: boolean;
  isApproved?: boolean;
  applicationState?: "started" | "paused";
}

const ApplicationDetails = ({
  isApplicationsSubmitted = false,
  isApproved = false,
  applicationState,
}: ApplicationDetailsProps) => {
  const router = useRouter();

  const { view, setView } = useGlobalStore();

  const handleViewModeChange = (newView: ViewOptions) => {
    setView(newView);
  };

  const handleNavigateToApprovedPage = () => {
    router.push("/campaigns/submitted-applications/2/approved");
  };

  return (
    <>
      <div
        className={`${!isApproved ? "border-b border-b-[#BFBFBF]" : ""} md:border-none`}
      >
        <div
          className={`${isApproved ? "hidden" : "flex items-center justify-between"}`}
        >
          <Button className="flex w-max items-center justify-end bg-transparent !px-0 !text-[clamp(0.49rem,3.5vw,1.125rem)] font-medium !leading-[1.6rem] text-navyBlueNormal hover:bg-transparent">
            Summitted Application (437)
          </Button>
          <Button
            onClick={handleNavigateToApprovedPage}
            rightIcon={
              <Image
                src="/svgs/icon-park_share.svg"
                alt=""
                width={16}
                height={16}
              />
            }
            className="flex w-max items-center justify-end bg-transparent !px-0 font-sf !text-[clamp(0.49rem,3.5vw,1.125rem)] font-normal !leading-[1.6rem] text-[#0D98FE] hover:bg-transparent"
          >
            10 Approved Applications
          </Button>
        </div>

        <div className="my-4 flex items-center justify-between">
          {
            <div className="w-full minDesktop:max-w-[35.1875rem]">
              <div className="hidden h-full w-full items-center gap-4 minDesktop:flex">
                {/* <SearchBar2 isApplicationsSubmitted={true} /> */}
                <SearchInputWithResultsDropdown />
                <FilterBtn />
              </div>

              <div className="flex h-full w-full flex-col minDesktop:hidden">
                {/* <SearchBar2 isApplicationsSubmitted={true} /> */}
                <SearchInputWithResultsDropdown />
                <div className="flex items-center justify-between">
                  <FilterBtn />
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] fold:text-base">Sort by:</p>
                    <CategoryDropdownBtn />
                  </div>
                </div>
              </div>
            </div>
          }
          <div className="flex items-center justify-end gap-4 minDesktop:ml-auto minDesktop:w-[500px]">
            <div className="hidden items-center gap-2 minDesktop:flex">
              <p className="text-[13px] fold:text-base">Sort by:</p>
              <CategoryDropdownBtn />
            </div>
            <div className="hidden items-center justify-between minDesktop:flex">
              <button
                onClick={() => setView("grid")}
                className={`rounded-lg p-[0.375rem] ${view === "grid" ? "bg-[#DBF0FF]" : ""}`}
              >
                {gridIcon()}
              </button>
              <button
                onClick={() => setView("list")}
                className={`rounded-lg p-[6px] ${view === "list" ? "bg-[#DBF0FF]" : ""}`}
              >
                {tilesIcon()}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isApproved ? (
        <div className="my-2 text-base font-medium leading-[25.6px] text-[#053559] maxDesktop:mb-0 maxDesktop:hidden">
          10 Approved Applications
        </div>
      ) : null}

      <ApplicationDetailsCard
        isApproved={isApproved}
        viewMode={view}
        toggleView={handleViewModeChange}
        applicationState={applicationState}
        isApplicationsSubmitted={isApplicationsSubmitted}
      />
    </>
  );
};

export default ApplicationDetails;
