'use client'

import React from 'react'
import ProfileHeader from '../components/ProfileHeader'
import StatSection from '../components/StatSection'
import FavouriteInfluencersSection from '../components/FavouriteInfluencersSection'
import InfluencerReviewSection from '../components/InfluencerReviewSection'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'

export default function ProfiePage() {
  return (
    <>
      <header className='hidden minDesktop:flex justify-between'>
        <h3 className='text-primary text-[31px] font-medium'>My Profile</h3>
        <HeaderNotifBtns />
      </header>
      <ProfileHeader />
      <div className='minDesktop:grid grid-cols-3 gap-4'>
        <StatSection />
        <FavouriteInfluencersSection />
      </div>
      <div className='minDesktop:grid grid-cols-3 gap-4'>
        <InfluencerReviewSection />
      </div>
    </>
  )
}
