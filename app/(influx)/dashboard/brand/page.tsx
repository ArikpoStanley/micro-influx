'use client'

import React from 'react'
import ProfileHeader from '../../../components/ProfileHeader'
import StatSection from '../../../components/StatSection'
import FavouriteInfluencersSection from '../../../components/FavouriteInfluencersSection'
import InfluencerReviewSection from '../../../components/InfluencerReviewSection'

export default function ProfiePage() {
  return (
    <>
      {/* <ProfileHeader /> */}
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
