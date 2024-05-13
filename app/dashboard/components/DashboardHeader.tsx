import SearchBar, { SearchBarMobile } from '@/app/components/SearchBar'
import Logo from '@/app/components/logo'
import { messageNotificationIcon, notificationIcon } from '@/app/helpers/svgs'
import Image from 'next/image'
import React from 'react'

export default function DashboardHeader() {
  return (
    <div>
      <header className='hidden lg:flex justify-between'>
        <h3 className='text-primary text-[31px] font-medium'>Dashboard</h3>
        <div className='flex gap-6'>
          <button>
            {messageNotificationIcon()}
          </button>
          <button>
            {notificationIcon()}
          </button>
        </div>
      </header>

      {/* Mobile Header */}
      <header className='pr-4'>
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
