import React, { useEffect, useRef, useState } from "react";

import { transactionHistoryTabsData } from "@/data/dummyDatas";
import { Campaigns } from "@/data/dummyDatas";

import BrandRender from "./BrandRender";
import BrandItem from "./table/BrandItem";

interface TabProps {
  tabs: string[];
}

export default function BrandTab({ tabs }: TabProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [hrPosition, setHrPosition] = useState(0);
  const [hrWidth, setHrWidth] = useState(0);
  const tabsContainerRef = useRef(null);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  useEffect(() => {
    const tabElements = document.querySelectorAll(".tabs-container ul li");
    const currentTab = tabElements[activeTab] as HTMLElement;
    const container = tabsContainerRef.current! as HTMLElement;
    if (currentTab && container) {
      setHrPosition(currentTab.offsetLeft - container.scrollLeft);
      setHrWidth(currentTab.clientWidth);

      currentTab.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeTab]);

  return (
    <div className="tabs-container" ref={tabsContainerRef}>
      <ul className="relative flex gap-2 overflow-x-auto scrollbar-none minDesktop:gap-14">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`${
              activeTab === index
                ? "rounded-md bg-primary font-semibold text-white transition minDesktop:bg-transparent minDesktop:text-primary"
                : "text-grayish"
            } relative flex-shrink-0 cursor-pointer px-[10px] py-2 text-[13px] minDesktop:px-6 minDesktop:py-3 minDesktop:text-base`}
            onClick={() => handleTabClick(index)}
          >
            <p>{tab}</p>
          </li>
        ))}
        <hr
          className={`duration-400 absolute bottom-0 left-0 hidden border-[1.5px] border-primary transition-transform delay-100 ease-in minDesktop:block`}
          style={{ width: hrWidth, transform: `translateX(${hrPosition}px)` }}
        />
      </ul>
      <div className="mt-4 w-full">
        <div className="hidden grid-cols-5 items-center justify-between gap-2 border-b-[2px] border-t-[0.2px] px-6 py-4 text-[13px] minDesktop:grid">
          <div className="col-span-2 text-base font-normal leading-6 text-primary">
            Campaign Title
          </div>
          <div className="text-base font-normal leading-6 text-primary">
            Date
          </div>
          <div className="text-base font-normal leading-6 text-primary">
            Status
          </div>
          <div className="text-base font-normal leading-6 text-primary">
            Amount
          </div>
        </div>
        {tabs[activeTab] === "Saved" ? (
          <BrandRender
            campaigns={transactionHistoryTabsData[tabs[activeTab]].data}
          />
        ) : (
          <BrandItem tabData={transactionHistoryTabsData[tabs[activeTab]]} />
        )}
      </div>
    </div>
  );
}
