'use client'

import React from 'react'
import ProfileHeader from '../../components/ProfileHeader'
import InfluencerReviewSection from '../../components/InfluencerReviewSection'
import { Heading } from '@/components/texts'

export default function ProfiePage() {
  return (
    <>
      <header className='hidden minDesktop:flex justify-between'>
        <div className='flex items-center'>
          <Heading>Ongoing Campaigns /</Heading>
          <Heading className='text-xl'>TechGuru Tech Review Series / Profile</Heading>
        </div>
      </header>
      <div className='mb-4'>
        <ProfileHeader editOption={false} />
      </div>
      <div className=''>
        <InfluencerReviewSection />s
      </div>
    </>
  )
}
