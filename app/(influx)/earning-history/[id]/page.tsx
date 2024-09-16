/* eslint-disable @next/next/no-img-element */
'use client'

import { cashIcon, hamburgerMenu, peopleIcon, shapesIcon, tailedBackArrow, tailedBackArrowSm, timeIcon } from '@/helpers/svgs'
import React from 'react'
import { Campaigns } from '@/data/dummyDatas'
import { useParams } from 'next/navigation'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/OpenMessageBtn'
import EarningsStatus from '../components/EarningsStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import EarningsDetailPageHeader from '../components/EarningsDetailPageHeader'
import EarningsDetailPageBody from '../components/EarningsDetailPageBody'
import EarningsReciept from '../components/EarningsReceipt'
import useGoBack from '@/hooks/useGoBack'

export default function EarningsDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find((campaign: CampaignProps) => campaign.id === +id);
  const goBack = useGoBack();

  return (
    <>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className='minDesktop:hidden cursor-pointer' onClick={goBack}>{tailedBackArrowSm()}</div>
          <div className='hidden minDesktop:block cursor-pointer' onClick={goBack}>{tailedBackArrow()}</div>
          <h4 className='text-2xl font-medium text-primary hidden minDesktop:block'>{campaign?.status} Campaigns /</h4><span className='text-lg font-normal'>{campaign?.title}</span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>
        {campaign?.status.toLowerCase() === 'ongoing' && <div className='hidden minDesktop:block'>
          <SquareButton text="" onClick={() => { }} />
        </div>}
      </div>
      {campaign && <div className='mt-4'>
        {campaign.status.toLowerCase() === 'completed' && <EarningsReciept campaign={campaign} />}
        <div className='minDesktop:shadow-lg minDesktop:p-6 mt-5 rounded-t-2xl'>
          <EarningsDetailPageHeader campaign={campaign} />
          <EarningsDetailPageBody />
        </div>
      </div>}
    </>
  )
}
