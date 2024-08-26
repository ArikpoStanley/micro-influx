import { doubleCheckMarkIcon } from '@/helpers/svgs'
import { CampaignStatusProps } from '@/types'
import React from 'react'

export default function CampaignStatus({ status }: { status: CampaignStatusProps }) {
    return (
        <div className={`flex items-center justify-between gap-2 py-2 px-3 text-center w-fit rounded-lg font-normal text-[13px] minDesktop:text-base ${status.styles}`}>
            {status.title.toLowerCase() === 'completed' && doubleCheckMarkIcon()}
            <p>{status.title}</p>
        </div>
    )
}
