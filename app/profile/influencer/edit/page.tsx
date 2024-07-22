'use client'

import React from 'react'
import EditProfileHeader from '../../components/EditProfileHeader'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import EditProfileSideInfo from '../../components/EditProfileSideInfo'
import { tailedBackArrow } from '@/helpers/svgs'
import { useRouter } from 'next/navigation'
import EditProfileFormInfluencer from '@/components/Forms/EditProfileFormInfluencer'

export default function ProfieEditPage() {
  const router = useRouter();

  return (
    <div className=' mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <header className='hidden minDesktop:flex justify-between'>
        <div className='flex gap-2'>
          <button onClick={() => router.back()}>{tailedBackArrow()}</button >
          <h3 className='text-primary text-[31px] font-medium'>Edit Profile</h3>
        </div>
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
      <div className='midDesktop:grid grid-cols-5 gap-4'>
        <EditProfileSideInfo userType='influencer' />
        <div className='col-span-3'>
          <EditProfileHeader />
          <div className='mt-16 minDesktop:mt-24 minDesktop:px-6'>
            <EditProfileFormInfluencer />
          </div>
        </div>
      </div>
    </div>
  )
}
