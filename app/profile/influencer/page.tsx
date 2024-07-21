'use client'

import React from 'react'
import ProfileHeader from '../components/ProfileHeader'
import StatSection from '../components/StatSection'
import FavouriteInfluencersSection from '../components/FavouriteInfluencersSection'
import InfluencerReviewSection from '../components/InfluencerReviewSection'

export default function ProfiePage() {
  return (
    <div  className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <ProfileHeader />
      <div className='minDesktop:grid grid-cols-3 gap-4'>
        <StatSection />
        <FavouriteInfluencersSection />
      </div>
      <div className='minDesktop:grid grid-cols-3 gap-4'>
        <InfluencerReviewSection />
      </div>
    </div>
  )
}
