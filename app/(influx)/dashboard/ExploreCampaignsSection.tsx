'use client'

import React, { useState } from 'react'
import ExploreHeader from './components/ExploreHeader'
import CampaignCardList from './components/CampaignCardList'
import { Campaigns } from '../../data/dummyDatas'
import CampaignCardGrid from './components/CampaignCardGrid'
import CampaignCardMobile from './components/CampaignCardMobile'
import { ViewStoreType } from '@/stores/dashboardSlice'
import { useGlobalStore } from '@/stores/globalStore'

export default function ExploreCampaignsSection() {
  const view = useGlobalStore((state) => state.view);

  return (
    <div>
      <div className='hidden minDesktop:block mt-4'>
        <ExploreHeader />
        <div className={`mt-4 ${view === 'grid' ? 'grid grid-cols-2 md:grid-cols-2 2xl:grid-cols-3 gap-4' : ''}`}>
          {Campaigns.map((campaign, index) => {
            return view === 'list' ? <CampaignCardList campaign={campaign} key={index} /> : <CampaignCardGrid campaign={campaign} key={index} />
          })}
        </div>
      </div>

      {/* Mobile View */}
      <div className='minDesktop:hidden mt-4'>
        <div className='mt-4'>
          {Campaigns.map((campaign, index) => {
            return <CampaignCardMobile campaign={campaign} key={index} />
          })}
        </div>
      </div>
    </div>
  )
}
