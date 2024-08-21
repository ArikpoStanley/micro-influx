'use client'

import React from 'react'
import ProfileHeader from '../../components/ProfileHeader'
import InfluencerReviewSection from '../../components/InfluencerReviewSection'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import { Heading } from '@/components/texts'

export default function ProfiePage() {
  return (
    <>
      <header className='hidden minDesktop:flex justify-between'>
        <div className='flex'>
          <Heading>Ongoing Campaigns / {""}</Heading>
          <Heading>TechGuru Tech Review Series / Profile</Heading>
        </div>
      </header>
      <div>
        <ProfileHeader />
      </div>
      <div className=''>
        <InfluencerReviewSection />
      </div>
    </>
  )
}
