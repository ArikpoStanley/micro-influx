import { doubleCheckMarkIcon } from '@/helpers/svgs'
import { CampaignStatusProps } from '@/types'
import React from 'react'

export default function TransactionsStatus({ status }: { status: CampaignStatusProps }) {
    return (
        <div className={`flex items-center justify-between gap-2 py-2 px-3 text-center w-fit rounded-lg font-medium text-[13px] minDesktop:text-[16px] ${status.styles}`}>
            {status.title.toLowerCase() === 'completed' && doubleCheckMarkIcon()}
            <p>{status.title}</p>
        </div>
    )
}
