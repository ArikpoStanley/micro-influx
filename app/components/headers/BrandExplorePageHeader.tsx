import SearchBar, { SearchBarMobile } from '@/components/SearchBar'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import Logo from '@/components/logo'
import { messageNotificationIcon, notificationIcon } from '@/helpers/svgs'
import Image from 'next/image'
import React from 'react'

export default function DashboardHeader() {
  return (
    <div className=''>
      <header className='hidden lg:flex justify-between items-center '>
        <h3 className='text-blueDarker text-[18px] font-medium'>Explore</h3>
        <SearchBar/>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className='pr-1'>
        <div className='lg:hidden flex justify-between'>
          <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
          <Logo />
          <button>
            {notificationIcon()}
          </button>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  )
}
