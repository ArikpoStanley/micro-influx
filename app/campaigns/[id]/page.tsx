'use client'

import { tailedBackArrow } from '@/helpers/svgs'
import React from 'react'
import { Campaigns } from '@/data/dummyDatas'
import { useParams } from 'next/navigation'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/SquareButton'

export default function CampaignDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find((campaign: CampaignProps) => campaign.id === +id);
  return (
    <div className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <a href='/campaigns'>{tailedBackArrow()}</a>
          <h4 className='text-2xl font-medium text-primary'>{campaign?.status} Campaign / <span className='text-lg font-normal'>{campaign?.title}</span></h4>
        </div>
        <SquareButton />
      </div>
      <div className='hidden minDesktop:grid grid-cols-3 py-4 gap-4'>
        {/* <FinancialOverview />
        <ProfileInfo /> */}
      </div>
      {/* <ExploreCampaignsSection /> */}
    </div>
  )
}
