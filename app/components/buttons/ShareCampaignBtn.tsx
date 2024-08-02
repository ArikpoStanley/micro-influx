import { shareIcon } from '@/helpers/svgs'
import React from 'react'

type Props = {
  userType?: string;
}

export default function ShareCampaignBtn(props: Props) {
  return (
    <button className={`${props.userType === 'brand' ? 'bg-white text-primary' : 'bg-primary text-white'} text-[10px] flex items-center gap-1 px-3 py-2 rounded-md font-medium`}>
        <p>Share Campaign Link</p>
        <div>{shareIcon()}</div>
    </button>
  )
}
