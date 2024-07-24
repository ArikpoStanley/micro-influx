/* eslint-disable @next/next/no-img-element */
'use client'

import { cashIcon, hamburgerMenu, peopleIcon, shapesIcon, tailedBackArrow, tailedBackArrowSm, timeIcon } from '@/helpers/svgs'
import React from 'react'
import { Campaigns } from '@/data/dummyDatas'
import { useParams } from 'next/navigation'
import { CampaignProps } from '@/types'
import SquareButton from '@/components/buttons/OpenMessageBtn'
import TransactionsStatus from '../../transaction-history/components/TransactionsStatus'
import { CampaignStatuses } from '@/data/appData'
import ShareCampaignBtn from '@/components/buttons/ShareCampaignBtn'
import TransactionsDetailPageHeader from '@/transaction-history/components/TransactionsDetailPageHeader'
import TransactionsDetailPageBody from '@/transaction-history/components/TransactionsDetailPageBody'
import TransactionsReciept from '@/transaction-history/components/TransactionsReceipt'

export default function CampaignDetailPage() {
  const { id } = useParams();
  const campaign = Campaigns.find((campaign: CampaignProps) => campaign.id === +id);
  return (
    <div className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <a className='minDesktop:hidden' href='/campaigns'>{tailedBackArrowSm()}</a>
           <a className='hidden minDesktop:block' href='/campaigns'>{tailedBackArrow()}</a>
          <h4 className='text-2xl font-medium text-primary hidden minDesktop:block'>{campaign?.status} Campaigns /</h4><span className='text-lg font-normal'>{campaign?.title}</span>
        </div>
        <button className="minDesktop:hidden">{hamburgerMenu()}</button>
        {campaign?.status.toLowerCase() === 'ongoing' && <div className='hidden minDesktop:block'>
          <SquareButton />
        </div>}
      </div>
      {campaign && <div className='mt-4'>
        {campaign.status.toLowerCase() === 'completed' && <TransactionsReciept campaign={campaign} />}
        <div className='minDesktop:shadow-lg minDesktop:p-6 mt-5 rounded-t-2xl'>
          <TransactionsDetailPageHeader campaign={campaign} />
          <TransactionsDetailPageBody />
        </div>
      </div>}
    </div>
  )
}
