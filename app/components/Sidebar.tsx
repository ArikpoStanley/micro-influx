'use client'

import React from 'react'
import Logo from './logo'
import Image from 'next/image'
import { dropDownIcon, homeIcon } from "../helpers/svgs"
import { usePathname } from 'next/navigation'
import SideBarBtn from './SideBarBtn'
import { SideButtonProps } from '../types'

export default function Sidebar() {
  const currentPage = usePathname().substring(1);

  console.log(currentPage)

  const SidebarOptions: Record<string, SideButtonProps> = {
    dashboard: {name: 'Dashboard', icon: homeIcon(), active: currentPage === 'dashboard'}
  }
  return (
    <div className='p-10 shadow-md w-60 md:w-80'>
      <div>
        <Logo />
        <div className='flex relative mt-6'>
          <Image src='/images/Profile.png' height={48} width={48} className='rounded-[10px]' alt='User Avatar' />
          <div>
            <h5 className='text-[#053559] text-[16px] md:text-[20px] font-bold leading-7'>
              Olivia Jacobs
            </h5>
            <p className='text-[16px] leading-7'>Lifestyle Influencer</p>
          </div>
          <button className='absolute right-0 top-2'>
            {dropDownIcon()}
          </button>
        </div>
      </div>

      <div>
        <SideBarBtn options={SidebarOptions[currentPage]}/>
      </div>
    </div>
  )
}
