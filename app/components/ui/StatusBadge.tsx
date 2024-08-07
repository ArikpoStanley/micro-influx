type StatusClassMap = {
   [key in statusVariant]: string
}
const statusClassMap: StatusClassMap = {
  info: 'bg-blueish text-[#0D98FE]',
  primary: 'bg-blueish text-primary',
  success: 'bg-[#EAF9F8] text-[#259D92]',
  danger: 'bg-[#FFEBF0] text-[#FF2121]',
}

import { doubleCheckMarkIcon } from '@/helpers/svgs'
import { CampaignStatusProps } from '@/types'
import React from 'react'

export enum statusVariant {
  info = 'info',
  primary = 'primary',
  success = 'success',
  danger = 'danger',
}

export default function EarningsStatus({ title, variant }: { title: string, variant: statusVariant }) {
  return (
    <div className={`flex items-center justify-between gap-2 py-2 px-3 text-center w-fit rounded-lg font-medium text-[13px] minDesktop:text-[16px] ${statusClassMap[variant]}`}>
      {title.toLowerCase() === 'completed' && doubleCheckMarkIcon()}
      <p>{title}</p>
    </div>
  )
}
