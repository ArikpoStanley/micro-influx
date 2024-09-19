'use client'

import React from 'react'
import CampaignOverviewCard from '../../../components/cards/CampaignOverviewCard'
import StatSection from '../../../components/StatSection'
import FavouriteInfluencersSection from '../../../components/FavouriteInfluencersSection'
import InfluencerReviewSection from '../../../components/InfluencerReviewSection'
import DashboardHeaderBrand from '../components/DashboardHeaderBrand'

export default function page() {
  return (
    <>
    <div className='mb-6'>
      <DashboardHeaderBrand />
    </div>
      <CampaignOverviewCard />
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
