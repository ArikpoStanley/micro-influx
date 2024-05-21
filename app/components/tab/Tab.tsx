import React, { useEffect, useState } from 'react';


interface TabProps {
    tabs: string[];
}

const Tab: React.FC<TabProps> = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [hrPosition, setHrPosition] = useState(0);
    const [hrWidth, setHrWidth] = useState(0);


    const handleTabClick = (index: number) => {
        setActiveTab(index);
    };

    useEffect(() => {
        const currentTab = document.querySelectorAll('.tabs-container li')[activeTab] as HTMLElement;

        if (currentTab) {
            setHrPosition(currentTab.offsetLeft);
            setHrWidth(currentTab.clientWidth);
        }
    }, [activeTab]);


    return (
        <div className='tabs-container'>
            <ul className='flex gap-14 overflow-y-auto scrollbar-none'>
                {tabs.map((tab, index) => (
                    <li
                        key={index}
                        className={`${activeTab === index ? 'text-primary font-semibold' : 'text-grayish'} cursor-pointer py-3 px-6 flex-shrink-0 relative`}
                        onClick={() => handleTabClick(index)}
                    >
                        <p >{tab}</p>
                    </li>
                ))}
                <hr className={`absolute bottom-0 left-0 border-primary border-[1.5px] transition-transform duration-400 delay-100 ease-in`}
                 style={{ width: hrWidth, transform: `translateX(${hrPosition}px)` }}
                />
            </ul>
        </div>
    );
};

export default Tab;
