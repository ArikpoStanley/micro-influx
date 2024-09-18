'use client'

import React, { useState } from 'react'
// import ExploreHeader from './components/ExploreHeader'
import CampaignCardList from '@/(influx)/dashboard/components/CampaignCardList'
import { Campaigns } from '@/data/dummyDatas'
import CampaignCardGrid from '@/(influx)/dashboard/components/CampaignCardGrid'
import CampaignCardMobile from '@/(influx)/dashboard/components/CampaignCardMobile'
import { CampaignProps} from '@/types'
import BrandExploreHeader from './BrandExploreHeader'
import InfluencerApplicationCardList from '@/components/cards/InfluencerApplicationCardList'
import InfluencerApplicationCardGrid from '@/components/cards/InfluencerApplicationCardGrid'
import InfluencerApplicationCardMobile from '@/components/cards/InfluencerApplicationCardMobile'
import { ViewStoreType } from '@/stores/dashboardSlice'
import { useGlobalStore } from '@/stores/globalStore'

export default function BrandExploreCampaignsSection() {
  const view = useGlobalStore((state) => state.view);

  return (
    <>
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
    </>
  )
}
