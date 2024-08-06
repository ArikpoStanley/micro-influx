import EarningsRender from "../../earning-history/components/EarningsRender";
import EarningsItem from "../../earning-history/components/table/EarningsItem";
import { transactionHistoryTabsData } from "@/data/dummyDatas";
import { Campaigns } from "@/data/dummyDatas";
import React, { useEffect, useRef, useState } from "react";

interface TabProps {
  tabs: string[];
}

export default function TransactionTab({ tabs }: TabProps) {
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
      <ul className="flex gap-2 minDesktop:gap-14 overflow-x-auto scrollbar-none relative">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`${
              activeTab === index
                ? "text-white minDesktop:text-primary bg-primary minDesktop:bg-transparent font-semibold rounded-md transition"
                : "text-grayish"
            } text-[13px] minDesktop:text-base cursor-pointer py-2 px-[10px] minDesktop:py-3 minDesktop:px-6 flex-shrink-0 relative`}
            onClick={() => handleTabClick(index)}
          >
            <p>{tab}</p>
          </li>
        ))}
        <hr
          className={`absolute bottom-0 left-0 border-primary border-[1.5px] transition-transform duration-400 delay-100 ease-in hidden minDesktop:block`}
          style={{ width: hrWidth, transform: `translateX(${hrPosition}px)` }}
        />
      </ul>
      <div className="w-full mt-4">
        <div className="hidden minDesktop:grid grid-cols-5 gap-2 justify-between items-center text-[13px] px-6 py-4 border-t-[0.2px] border-b-[2px]">
          <div className="font-normal text-base leading-6 col-span-2">Campaign Title</div>
          <div className="font-normal text-base leading-6">Date</div>
          <div className="font-normal text-base leading-6">Status</div>
          <div className="font-normal text-base leading-6">Amount</div>
        </div>
        {tabs[activeTab] === "Saved" ? (
          <EarningsRender campaigns={transactionHistoryTabsData[tabs[activeTab]].data} />
        ) : (
          <EarningsItem tabData={transactionHistoryTabsData[tabs[activeTab]]} />
        )}
      </div>
    </div>
  );
}
