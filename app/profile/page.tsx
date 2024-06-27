'use client'

import React from 'react'
import ProfileHeader from './components/ProfileHeader'
import BarChart from '@/components/BarChart'

export default function ProfiePage() {
  return (
    <div  className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <ProfileHeader />
      <div className='grid grid-cols-3'>
        <div className='col-span-2'>
          <BarChart />
        </div>
      </div>
    </div>
  )
}
