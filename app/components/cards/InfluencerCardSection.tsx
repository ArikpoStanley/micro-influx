"use client";

import { useState } from "react";
import ViewSwitch from "../buttons/ViewSwitch";
import Badge from "../texts/Badge";
import InfluencerCard from "./InfluencerCard";
import InfluencerCardGrid from "./InfluencerCardGrid";
import { BiChevronDown } from "react-icons/bi";

type View = "list" | "grid";

function InfluencerCardSection() {
  const [viewMode, setViewMode] = useState<View>("list");
  const [openDropdowns, setOpenDropdowns] = useState<boolean[]>([false, false]);

  const handleViewModeChange = (newView: View) => {
    setViewMode(newView);
  };

  const toggleDropdown = (index: number) => {
    setOpenDropdowns((prev) =>
      prev.map((isOpen, i) => (i === index ? !isOpen : isOpen))
    );
  };

  const advancedFilters = [
    {
      name: "Category",
      description: "All",
      options: ["Photography", "Videography", "Influencer Marketing"],
    },
    {
      name: "Location",
      description: "Worldwide",
      options: ["Worldwide", "Local", "Regional"],
    },
  ];

  return (
    <>
      <div className="my-4 flex items-center justify-between">
        <div className="flex flex-col gap-4 px-4 md:flex-row md:items-center">
          <p className="text-base font-normal text-blueDarker">
            Advanced Filters:
          </p>
          <div className="flex lg:flex-wrap items-center lg:gap-2 gap-1 relative">
            {advancedFilters.map((item, idx) => (
              <div key={idx} className="relative">
                <div
                  className="flex items-center gap-1 cursor-pointer bg-blueLight lg:rounded-[8px] rounded-[4px] px-1 py-1"
                  onClick={() => toggleDropdown(idx)}
                >
                  <Badge className="text-sm md:text-base">
                    {item.name}: {item.description}
                  </Badge>
                  <BiChevronDown size={20} color="#053559" />
                </div>

                {openDropdowns[idx] && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    <ul className="py-2 text-sm text-gray-700">
                      {item.options.map((option, optIdx) => (
                        <li
                          key={optIdx}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => {
                            // Handle selection here
                            console.log(`Selected ${option}`);
                            toggleDropdown(idx); // Close dropdown after selection
                          }}
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <ViewSwitch toggleView={handleViewModeChange} />
      </div>

      <div
        className={`${
          viewMode === "grid"
            ? "grid-cols-2 md:grid md:grid-cols-2 2xl:grid-cols-3"
            : "flex-col md:flex"
        } hidden gap-4`}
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
