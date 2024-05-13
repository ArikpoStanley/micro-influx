'use client'

import React, { useState } from 'react'
import ExploreHeader from './components/ExploreHeader'
import CampaignCardList from './components/CampaignCardList'
import { Campaigns } from '../data/dummyDatas'
import { useViewStore } from './store/viewStore'
import CampaignCardGrid from './components/CampaignCardGrid'
import { ViewStoreType } from '../types'

export default function ExploreCampaignsSection() {
  const { view } = useViewStore() as ViewStoreType;

  return (
    <div className='mt-4'>
      <ExploreHeader />
      <div className={`mt-4 ${view === 'grid' ? 'grid grid-cols-3 gap-4' : ''}`}>
        {Campaigns.map((campaign, index) => {
          return view === 'list' ? <CampaignCardList campaign={campaign} key={index} /> : <CampaignCardGrid campaign={campaign} key={index} />
        })}
      </div>
    </div>
  )
}
