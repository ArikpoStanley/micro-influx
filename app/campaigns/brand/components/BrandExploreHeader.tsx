import SearchBar, { SearchBarMobile } from '@/components/SearchBar'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import Logo from '@/components/logo'
import SearchResult from '@/dashboard/components/SearchResult'
import { linkIcon, messageNotificationIcon, notificationIcon } from '@/helpers/svgs'
import Image from 'next/image'
import React from 'react'

export default function BrandExploreHeader() {
  return (
    <div>
        <div className='flex justify-between items-center'>
            <h4 className='minDesktop:text-[31px] text-primary font-medium'>Summitted Application (437)</h4>
            <button className='flex  items-center gap-1 fold:gap-2 text-[8px] fold:text-[10px] minDesktop:text-base text-blueNormal'>
              <p>10 Approved Applications</p>
              <div>{linkIcon()}</div>
            </button>
        </div>
            <SearchBarMobile />
        <div className='h-full'>
          <SearchResult userType='brand' />
        </div>
    </div>
  )
}
