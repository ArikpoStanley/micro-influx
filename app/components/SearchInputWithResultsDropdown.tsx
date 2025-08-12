"use client";

import Image from "next/image";
import React, { useState } from "react";

import { searchIcon } from "@/helpers/svgs";

interface Influencer {
  name: string;
  image: string;
}

const SearchInputWithResultsDropdown: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const influencers: Influencer[] = [
    {
      name: "Olivia Tchakounte Jean Ndongo",
      image: "/images/campaign3.png",
    },
    {
      name: "Michel Ngwane Olivia Ngassa",
      image: "/images/campaign3.png",
    },
    {
      name: "Samuel Nkeng Eric Olivia",
      image: "/images/campaign3.png",
    },
    {
      name: "David Olivia jane Njock",
      image: "/images/campaign3.png",
    },
    {
      name: "Paul Tchoua Olivia Njie",
      image: "/images/campaign3.png",
    },
  ];

  const filteredInfluencers = influencers.filter((influencer) =>
    influencer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative z-[9999] h-max w-full">
      <div className="relative h-11 w-full rounded-lg bg-[#E7F5FF] minDesktop:block">
        <div className="absolute left-3 top-[55%] translate-y-[-50%] text-primary">
          {searchIcon()}
        </div>
        <input
          type="search"
          placeholder="Search Description"
          className="h-full w-full rounded-lg bg-[#E7F5FF] pl-9 pr-2 placeholder:text-[13px] placeholder:font-medium placeholder:text-primary"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsDropdownVisible(e.target.value.length > 0);
          }}
          onFocus={() => setIsDropdownVisible(searchTerm.length > 0)}
        />
      </div>

      {searchTerm.length > 0 && filteredInfluencers.length === 0 && (
        <div className="absolute z-[9999] mt-1 w-full rounded-md bg-white px-4 py-4 font-sf text-sm leading-[1.4rem] shadow-md">
          No search result found
        </div>
      )}

      {isDropdownVisible && filteredInfluencers.length > 0 && (
        <div className="absolute z-[9999] mt-1 w-full rounded-md bg-white shadow-md">
          <div className="border-b border-[#BFBFBF] px-4 py-2">
            <div className="font-sf text-sm leading-[1.4rem]">
              Search results:{" "}
              <span className="font-medium text-[#053559]">
                {filteredInfluencers.length} Influencers
              </span>
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filteredInfluencers.map((influencer, index) => (
              <button
                key={index}
                className="flex w-full items-center px-4 py-2 text-left hover:bg-gray-100"
              >
                <Image
                  src={influencer.image}
                  alt={influencer.name}
                  width={32}
                  height={32}
                  className="mr-3 rounded-full object-cover"
                />
                <div>
                  <div className="font-sf text-sm font-medium leading-[1.4rem] text-navyBlueNormal">
                    {influencer.name}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchInputWithResultsDropdown;
