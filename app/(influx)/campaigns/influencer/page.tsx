'use client'

import React from 'react'
import CampaignsHeader from '../components/CampaignsHeader'
import Tab from '@/components/tab/Tab'
import { campaignTabNames } from '@/data/appData'
import { campaignTabsData } from '@/data/dummyDatas';
import { CampaignProps, CampaignTabDataProps } from '@/types'
import CampaignItem from '../components/table/CampaignItem'
import CampaignRender from '../components/CampaignRender'

export default function CampaignsPage() {
  return (
    <>
      <CampaignsHeader />
      <div className='mt-6'>
        <Tab
          tabs={campaignTabNames}
          tabData={campaignTabsData}
          renderSavedTab={(tabData: CampaignProps[]) => {
            return <CampaignRender campaigns={tabData} /> 
          }}
          renderTableTab={(tabData: CampaignTabDataProps) => {
            return <CampaignItem tabData={tabData} />
          }}
        />
      </div>
    </>
  )
}
