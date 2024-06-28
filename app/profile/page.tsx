'use client'

import React from 'react'
import ProfileHeader from './components/ProfileHeader'
import BarChart from '@/components/BarChart/BarChart'
import { dot, linkIcon } from '@/helpers/svgs'
import FavoriteInfluencerCard from '@/components/cards/FavoriteInfluencerCard'
import InfluencerReviewCard from '@/components/cards/InfluencerReviewCard'

export default function ProfiePage() {
  return (
    <div  className='mx-4 md:mx-auto w-full py-4 minDesktop:py-10 minDesktop:px-4'>
      <ProfileHeader />
      <div className='grid grid-cols-3 gap-4'>
        <div className='col-span-2 bg-white my-2 shadow rounded-2xl py-4 px-6'>
          <div className='flex justify-between items-center mb-6 py-4 border-b'>
            <h1 className='text-primary text-xl font-medium'>Financial Overview</h1>
            <a className='text-[#0D98FE] flex items-center gap-2' href="#">
              <p>View All Transaction</p>
              <div>{linkIcon()}</div>
            </a>
          </div>
          <BarChart />
          <div className='flex items-center gap-4 text-[12px] py-6 border-t mt-6'>
            <h6 className='text-primary font-bold'>January Summary:</h6>
            <div className='flex items-center gap-2'>
              <p className='text-[#595959]'>Total Payout</p>
              <div>{dot()}</div>
              <p className='font-bold text-primary'>$500</p>
            </div>

            <div className='flex items-center gap-2'>
              <p className='text-[#595959]'>Total Fund in Escrow</p>
              <div>{dot()}</div>
              <p className='font-bold text-primary'>$350</p>
            </div>

            <div className='flex items-center gap-2'>
              <p className='text-[#595959]'>Total Expenditure</p>
              <div>{dot()}</div>
              <p className='font-bold text-primary'>$850</p>
            </div>
          </div>
        </div>

        <div className='col-span-1 bg-white my-2 shadow rounded-2xl py-4 px-6'>
          <div className='flex justify-between items-center mb-6 py-4 border-b'>
            <h1 className='text-primary text-xl font-medium'>Favorite Influencers</h1>
            <a className='text-[#0D98FE] flex items-center gap-2' href="#">
              <div>{linkIcon()}</div>
            </a>
          </div>
          {[0,1,2,3,4,5,6,7].map((item: number) => <FavoriteInfluencerCard key={item} />)}
        </div>
      </div>

      {/* Influencer Review */}
      <div className='grid grid-cols-3 gap-4'>
        <div className='col-span-2 bg-white my-2 shadow rounded-2xl py-4 px-6'>
          <div className='flex justify-between items-center mb-6 py-4 border-b'>
            <h1 className='text-primary text-xl font-medium'>Influencer Review</h1>
          </div>
          {[0,1,2,3,4,5,6,7].map((item: number) => <InfluencerReviewCard key={item} />)}
        </div>
      </div>
    </div>
  )
}
