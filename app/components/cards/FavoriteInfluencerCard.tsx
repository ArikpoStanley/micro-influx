import { activeBookmarkIcon } from '@/helpers/svgs'
import { Image } from 'antd'
import React from 'react'

export default function FavoriteInfluencerCard() {
  return (
    <div className='flex items-center justify-between my-4 minDesktop:my-6'>
      <div className='flex items-center gap-2'>
        <Image src='/images/oliviaDp.png' height={32} width={32} alt='Influencer display' />
        <p className='text-navyBlueNormal'>Influencer’s Name</p>
      </div>
      <div>{activeBookmarkIcon()}</div>
    </div>
  )
}
