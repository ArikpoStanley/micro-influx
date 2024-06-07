/* eslint-disable @next/next/no-img-element */
'use client'

import { cashIcon, peopleIcon, shapesIcon, tailedBackArrow, timeIcon } from '@/helpers/svgs'
import React from 'react'
import { Campaigns } from '@/data/dummyDatas'
import { useParams } from 'next/navigation'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/SquareButton'
import CampaignStatus from '../components/CampaignStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import CampaignDetailPageHeader from '../components/CampaignDetailPageHeader'
import CampaignDetailPageBody from '../components/CampaignDetailPageBody'
import CampaignReciept from '../components/CampaignReciept'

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
      {campaign && <div className='mt-4'>
        <CampaignReciept campaign={campaign} />
        <div className='shadow-lg p-6 mt-5 rounded-t-2xl'>
          <CampaignDetailPageHeader campaign={campaign} />
          <CampaignDetailPageBody />
        </div>
      </div>}
    </div>
  )
}
