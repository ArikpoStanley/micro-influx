'use client'

import React, { useState } from 'react'
// import ExploreHeader from './components/ExploreHeader'
import CampaignCardList from '@/dashboard/components/CampaignCardList'
import { Campaigns } from '@/data/dummyDatas'
import { useViewStore } from '@/dashboard/store/viewStore'
import CampaignCardGrid from '@/dashboard/components/CampaignCardGrid'
import CampaignCardMobile from '@/dashboard/components/CampaignCardMobile'
import { CampaignProps, ViewStoreType } from '@/types'
import BrandExploreHeader from './BrandExploreHeader'
import InfluencerApplicationCardList from '@/components/cards/InfluencerApplicationCardList'
import InfluencerApplicationCardGrid from '@/components/cards/InfluencerApplicationCardGrid'
import InfluencerApplicationCardMobile from '@/components/cards/InfluencerApplicationCardMobile'

export default function BrandExploreCampaignsSection() {
  const { view } = useViewStore() as ViewStoreType;

  return (
    <div>
      <div className='hidden minDesktop:block mt-4'>
        {/* <ExploreHeader /> */}
        <BrandExploreHeader />
        <div className={`mt-4 rounded-2xl px-2 ${view === 'grid' ? 'grid grid-cols-2 maxDesktop:grid-cols-3 gap-4' : 'minDesktop:shadow-2xl'}`}>
          {Campaigns.map((campaign: CampaignProps, index: number) => {
            return view === 'list' ? <InfluencerApplicationCardList key={index} /> : <InfluencerApplicationCardGrid key={index} />
          })}
        </div>
      </div>

      {/* Mobile View */}
      <div className='minDesktop:hidden mt-4'>
        <BrandExploreHeader />
        <div className='mt-4'>
          {Campaigns.map((campaign: CampaignProps, index: number) => {
            return <InfluencerApplicationCardMobile key={index} />
          })}
        </div>
      </div>
    </div>
  )
}
