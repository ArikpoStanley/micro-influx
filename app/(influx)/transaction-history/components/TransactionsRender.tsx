import CampaignCardList from '@/(influx)/dashboard/components/CampaignCardList'
import CampaignCardMobile from '@/(influx)/dashboard/components/CampaignCardMobile'
import { CampaignProps } from '@/types'
import React from 'react'

export default function TransactionsRender({ campaigns }: { campaigns: CampaignProps[] }) {
    return (
        <div>
            <div className='mt-4'>
                {campaigns.map((campaign, index) => {
                    return (
                        <div key={index}>
                            <CampaignCardList campaign={campaign} />
                            <CampaignCardMobile campaign={campaign} />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
