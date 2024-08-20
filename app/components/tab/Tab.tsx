"use client"
import CampaignRender from '@/(influx)/campaigns/components/CampaignRender';
import { CampaignProps, CampaignTabDataProps } from '@/types';
import React, { useEffect, useRef, useState } from 'react';

type CampaignData = {
    [key: string]: CampaignTabDataProps
}
interface TabProps {
    tabs: string[];
    renderTableTab?: (props: CampaignTabDataProps) => JSX.Element,
    renderSavedTab?: (props: CampaignProps[]) => JSX.Element,
    tabData: CampaignData
}

export default function Tab({ tabs, renderTableTab, tabData, renderSavedTab }: TabProps) {
    const [activeTab, setActiveTab] = useState<number>(0);
    const [hrPosition, setHrPosition] = useState(0);
    const [hrWidth, setHrWidth] = useState(0);
    const tabsContainerRef = useRef(null);
    const handleTabClick = (index: number) => {
        setActiveTab(index);
    };

    useEffect(() => {
        const tabElements = document.querySelectorAll('.tabs-container ul li');
        const currentTab = tabElements[activeTab] as HTMLElement;
        const container = tabsContainerRef.current! as HTMLElement;
        if (currentTab && container) {
            setHrPosition(currentTab.offsetLeft - container.scrollLeft);
            setHrWidth(currentTab.clientWidth);

            currentTab.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
    }, [activeTab]);

    return (
        <div className='tabs-container' ref={tabsContainerRef}>
            <ul className='flex gap-2 minDesktop:gap-14 overflow-x-auto scrollbar-none relative'>
                {tabs.map((tab, index) => (
                    <li
                        key={index}
                        className={`${activeTab === index ? 'text-white minDesktop:text-primary bg-primary minDesktop:bg-transparent font-semibold rounded-md transition-all' : 'text-grayish'} text-sm minDesktop:text-base cursor-pointer py-2 px-[10px] minDesktop:py-3 minDesktop:px-6 relative whitespace-nowrap`}
                        onClick={() => handleTabClick(index)}
                    >
                        <p>{tab}</p>
                    </li>
                ))}
                <hr className={`absolute bottom-0 left-0 border-primary border-[1.5px] transition-transform duration-300 ease-out hidden minDesktop:block`}
                    style={{ width: hrWidth, transform: `translateX(${hrPosition}px)` }}
                />
            </ul>
            <div className='w-full mt-4'>
                {tabs[activeTab] === 'Saved' ? (renderSavedTab && renderSavedTab(tabData[tabs[activeTab]].data)) : (renderTableTab && renderTableTab(tabData[tabs[activeTab]]))}
            </div>
        </div>
    );

};
