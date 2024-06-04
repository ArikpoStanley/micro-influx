'use client'

import React from 'react'
import CampaignsHeader from './components/CampaignsHeader'
import Tab from '@/components/tab/Tab'
import { campaignTabNames } from '@/data/appData'

export default function CampaignsPage() {
  return (
    <div className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <CampaignsHeader />
      <div className='mt-6'>
        <Tab tabs={campaignTabNames} />
      </div>
      <div className='hidden minDesktop:grid grid-cols-3 py-4 gap-4'>
        {/* <FinancialOverview />
        <ProfileInfo /> */}
      </div>
      {/* <ExploreCampaignsSection /> */}
    </div>
  )
}
