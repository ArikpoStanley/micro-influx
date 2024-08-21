'use client'

import React from 'react'
import ProfileHeader from '../../components/ProfileHeader'
import InfluencerReviewSection from '../../components/InfluencerReviewSection'

export default function ProfiePage() {
  return (
    <>
      <div>
        <ProfileHeader />
      </div>
      <div className=''>
        <InfluencerReviewSection />
      </div>
    </>
  )
}
