'use client'

import React, { useState } from 'react'
import ExploreHeader from './components/ExploreHeader'
import CampaignCard from './components/CampaignCard'
import { Campaigns } from '../data/dummyDatas'

export default function ExploreCampaignsSection() {
  return (
    <div className='mt-4'>
        <ExploreHeader />
        {Campaigns.map((campaign, index) => <CampaignCard campaign={campaign} key={index} />)}
    </div>
  )
}
