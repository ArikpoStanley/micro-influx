"use client";

import React, { useEffect, useRef, useState } from "react";

import CampaignRender from "@/(influx)/campaigns/components/CampaignRender";
import { CampaignProps, CampaignTabDataProps } from "@/types";

type CampaignData = {
  [key: string]: CampaignTabDataProps;
};
interface TabProps {
  tabs: string[];
  renderTableTab?: (props: CampaignTabDataProps) => JSX.Element;
  renderSavedTab?: (props: CampaignProps[]) => JSX.Element;
  tabData: CampaignData;
}

export default function Tab({
  tabs,
  renderTableTab,
  tabData,
  renderSavedTab,
}: TabProps) {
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
      <ul className="relative flex gap-2 overflow-x-auto scrollbar-none">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`${activeTab === index ? "rounded-md bg-primary font-semibold text-white transition-all minDesktop:bg-transparent minDesktop:text-primary" : "text-grayish"} relative cursor-pointer whitespace-nowrap px-[10px] py-2 text-sm minDesktop:px-6 minDesktop:py-3 minDesktop:text-base`}
            onClick={() => handleTabClick(index)}
          >
            <p>{tab}</p>
          </li>
        ))}
        <hr
          className={`absolute bottom-0 left-0 hidden border-[1.5px] border-primary transition-transform duration-300 ease-out minDesktop:block`}
          style={{ width: hrWidth, transform: `translateX(${hrPosition}px)` }}
        />
      </ul>
      <div className="mt-4 w-full">
        {tabs[activeTab] === "Saved"
          ? renderSavedTab && renderSavedTab(tabData[tabs[activeTab]].data)
          : renderTableTab && renderTableTab(tabData[tabs[activeTab]])}
      </div>
    </div>
  );
}
