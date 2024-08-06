'use client'

import React from 'react'
import CampaignsHeader from '../components/CampaignsHeader'
import Tab from '@/components/tab/Tab'
import { campaignTabNames } from '@/data/appData'

export default function CampaignsPage() {
  return (
    <>
      <CampaignsHeader />
      <div className='mt-6'>
        <Tab tabs={campaignTabNames} />
      </div>
    </>
  )
}
