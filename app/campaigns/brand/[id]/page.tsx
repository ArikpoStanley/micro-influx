/* eslint-disable @next/next/no-img-element */
'use client'

import { cashIcon, hamburgerMenu, peopleIcon, shapesIcon, tailedBackArrow, tailedBackArrowSm, timeIcon } from '@/helpers/svgs'
import React from 'react'
import { Campaigns } from '@/data/dummyDatas'
import { useParams } from 'next/navigation'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/OpenMessageBtn'
import CampaignStatus from '../../components/CampaignStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import CampaignDetailPageHeader from '../../components/CampaignDetailPageHeader'
import CampaignDetailPageBody from '../../components/CampaignDetailPageBody'
import CampaignReciept from '../../components/CampaignReciept'
import BrandExploreHeader from '../components/BrandExploreHeader'
import BrandExploreCampaignsSection from '../components/BrandExploreCampaignsSection'

export default function CampaignDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find((campaign: CampaignProps) => campaign.id === +id);
  return (
    <div className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <a className='minDesktop:hidden' href='/campaigns/brand'>{tailedBackArrowSm()}</a>
           <a className='hidden minDesktop:block' href='/campaigns/brand'>{tailedBackArrow()}</a>
          <h4 className='text-2xl font-medium text-primary hidden minDesktop:block'>{campaign?.status} Campaigns /</h4><span className='text-lg font-normal'>{campaign?.title}</span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>
        {campaign?.status.toLowerCase() === 'ongoing' && <div className='hidden minDesktop:block'>
          <SquareButton text='Start Campaign' onClick={() => {
            //TODO: implement this method
          }} />
        </div>}
      </div>
      {campaign && <div className='mt-4'>
        {campaign.status.toLowerCase() === 'completed' && <CampaignReciept campaign={campaign} />}
        <div className='mt-5 rounded-t-2xl flex flex-col gap-4'>
          <CampaignDetailPageHeader campaign={campaign} userType='brand' />
          {/* <BrandExploreHeader /> */}
          <BrandExploreCampaignsSection />
        </div>
      </div>}
    </div>
  )
}
