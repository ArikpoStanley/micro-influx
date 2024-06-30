'use client'

import React from 'react'
import EditProfileHeader from '../components/EditProfileHeader'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import EditProfileSideInfo from '../components/EditProfileSideInfo'

export default function ProfieEditPage() {
  return (
    <div className=' mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <header className='hidden minDesktop:flex justify-between'>
        <h3 className='text-primary text-[31px] font-medium'>Edit Profile</h3>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className='pr-1'>
        <div className='minDesktop:hidden flex justify-between'>
          <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
          <h3 className='text-primary font-medium'>Edit Profile</h3>
          <HeaderNotifBtns />
        </div>
      </header>
      <div className='minDesktop:grid grid-cols-5 gap-4'>
        <EditProfileSideInfo />
        <div className='col-span-3'>
          <EditProfileHeader />
          <div className='minDesktop:grid grid-cols-3 gap-4'>
          </div>
        </div>
      </div>
    </div>
  )
}
