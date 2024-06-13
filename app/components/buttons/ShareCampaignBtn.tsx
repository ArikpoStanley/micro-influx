import { shareIcon } from '@/helpers/svgs'
import React from 'react'

export default function ShareCampaignBtn() {
  return (
    <button className='bg-primary text-white text-[10px] flex items-center gap-1 px-3 py-2 rounded-md font-medium'>
        <p>ShareCampaignBtn</p>
        <div>{shareIcon()}</div>
    </button>
  )
}
