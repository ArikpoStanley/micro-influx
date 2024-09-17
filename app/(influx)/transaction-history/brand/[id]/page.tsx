/* eslint-disable @next/next/no-img-element */
'use client'

import { cashIcon, hamburgerMenu, peopleIcon, shapesIcon, tailedBackArrow, tailedBackArrowSm, timeIcon } from '@/helpers/svgs'
import React from 'react'
import { Campaigns } from '@/data/dummyDatas'
import { useParams } from 'next/navigation'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/OpenMessageBtn'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import BrandDetailPageHeader from '../components/BrandDetailPageHeader'
import BrandDetailPageBody from '../components/BrandDetailPageBody'
import BrandReciept from '../components/BrandReceipt'
import BrandDetailCard from '../components/BrandDetailCard'
import BrandDetailCardHeader from '../components/BrandDetailCardHeader'
import useGoBack from '@/hooks/useGoBack'

export default function BrandDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find((campaign: CampaignProps) => campaign.id === +id);
  const goBack = useGoBack();

  const chatHeaderData = {
    influencerName: "Influencer's Name",
    niche: "Niche / Category",
    image: "/images/campaign1.png",
    price: "$3,500"
  };

  const brandfooterData = {
    influencer: "Hired Influencers",
    influencerNumber: "3 Influencers"
  };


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
        {campaign.status.toLowerCase() === 'completed' && <BrandReciept campaign={campaign} />}
        <div className='minDesktop:shadow-lg minDesktop:p-6 mt-5 rounded-t-2xl'>
          <BrandDetailPageHeader campaign={campaign} />
          <BrandDetailPageBody />
        </div>
      </div>}
      <div className='flex flex-col gap-8'>
        <div className='mt-4'>
          <BrandDetailCardHeader data={brandfooterData} />
        </div>
        <div>
          <BrandDetailCard data={chatHeaderData} />
        </div>
        <div>
          <BrandDetailCard data={chatHeaderData} />
        </div>
        <div>
          <BrandDetailCard data={chatHeaderData} />
        </div>

      </div>
    </>
  )
}
