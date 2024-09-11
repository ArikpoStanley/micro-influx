'use client'

import React from 'react'
import Image from 'next/image'
import { campaignIcon, dropDownIcon, earningIcon, homeIcon, messagesIcon, progressIcon, settingsIcon } from "../helpers/svgs"
import { usePathname } from 'next/navigation'
import SideBarBtn from './SideBarBtn'
import { SideButtonProps } from '../types'
import { CampaignShortcuts } from '../data/dummyDatas'
import CampaignShortcut from './CampaignShortcut'
import { isRequiredPage, } from '@/helpers'
import { Heading } from './texts'
import { forwardsOrBackwards } from '@/(influx)/layout'
import LinkTransition from './LinkTransition'

export default function Sidebar({ updateMainTransition }: { updateMainTransition: (direction: forwardsOrBackwards) => void }) {
  const pathName = usePathname();
  const currentPage = pathName.substring(1);

  const SidebarOptions: Record<string, SideButtonProps> = {
    dashboard: { name: 'Dashboard', icon: homeIcon(), active: currentPage.startsWith('dashboard'), path: '/dashboard', hasVariant: true },
    campaigns: { name: 'Campaigns', icon: campaignIcon(), active: currentPage.startsWith('campaigns') || isRequiredPage(pathName, '/campaigns'), path: '/campaigns', hasVariant: true },
    messages: { name: 'Messages', icon: messagesIcon(), active: currentPage.startsWith('messages'), path: '/messages', hasVariant: false },
    earning: { name: 'Earning History', icon: earningIcon(), active: currentPage === 'earning-history' || isRequiredPage(pathName, '/earning-history'), path: '/earning-history', hasVariant: false },
    transaction: { name: 'Transaction History', icon: earningIcon(), active: currentPage.startsWith('transaction-history'), path: '/transaction-history', hasVariant: true },
    settings: { name: 'Settings', icon: settingsIcon(), active: currentPage == 'settings', path: '/settings', hasVariant: false },
  }
  function onSideBarClicked(option: string, isActiveOption: boolean) {
    const order = ['dashboard', 'campaigns', 'messages', 'earning', 'transaction', 'settings']
    console.log(currentPage)
    console.log(option)
    const indexOfCurrent = order.findIndex(item => currentPage.startsWith(item));
    console.log(indexOfCurrent)
    const indexOfOption = order.findIndex(item => item === option);
    console.log(indexOfOption)
    if (indexOfCurrent < indexOfOption) {
      updateMainTransition('forwards');
    } else if (indexOfCurrent > indexOfOption) {
      updateMainTransition('backwards');
    }
  }
  return (
    <aside className='hidden minDesktop:block px-4 py-10 minDesktop:p-10 shadow-md rounded-r-2xl minDesktop:rounded-none max-w-80 overflow-y-auto minDesktop:max-h-screen chat scrollbar-none'>
      <div>
        <a href="/">
          <Heading className='text-[18px] font-bold'>Micro-Influx</Heading>
        </a>
        <div className='flex relative mt-6'>
          <Image src='/images/Profile.png' height={48} width={48} className='rounded-[10px]' alt='User Avatar' />
          <div>
            <h5 className='text-[#053559] text-[16px] minDesktop:text-[20px] font-bold leading-7'>
              Olivia Jacobs
            </h5>
            <p className='text-[16px] leading-7'>Lifestyle Influencer</p>
          </div>
          <LinkTransition href='/profile/brand' className='absolute right-0 top-2'>
            {dropDownIcon()}
          </LinkTransition>
        </div>
      </div>

      {/* Pages */}
      <div className='mt-6'>
        {Object.entries(SidebarOptions).map(([key, option], idx) => (
          <div onClick={(e) => onSideBarClicked(key, option.active)} key={idx}>
            <SideBarBtn option={option} />
          </div>
        ))}
      </div>

      {/* Profile Information */}
      <div className='bg-[#E7F5FF] p-4 rounded-lg flex flex-col justify-center items-center gap-y-2 my-12'>
        {progressIcon()}
        <h5 className='text-[13px] minDesktop:text-[16px] text-primary font-bold'>Profile Information</h5>
        <p className='text-[10px] minDesktop:text-[12px] text-[#737373] text-center'>Enhance your chances of selection by completing your profile – a fully detailed profile attracts more opportunities!</p>
        <button className='bg-primary py-2 text-center text-[10px] minDesktop:text-[12px] font-medium mt-3 text-white w-full rounded-md'>Complete my Profile</button>
      </div>

      {/* Campaign Shortcuts */}
      <div>
        <div className='flex justify-between mb-5'>
          <h6 className='text-[13px] minDesktop:text-[16px] font-medium'>Campaign Shortcuts</h6>
          <button className='bg-[#E7F5FF] text-[10px] text-primary py-1 px-2 rounded-[4px] font-medium'>View All</button>
        </div>
        {CampaignShortcuts.map((campaign, idx) => (
          <CampaignShortcut campaign={campaign} key={idx} />
        ))}
      </div>
    </aside>
  )
}
