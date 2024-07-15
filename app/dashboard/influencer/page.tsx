import React from 'react'
import DashboardHeader from '../components/DashboardHeader'
import FinancialOverview from '../components/FinancialOverview'
import ProfileInfo from '../components/ProfileInfo'
import ExploreCampaignsSection from '../ExploreCampaignsSection'

export default function Dashboard() {
  return (
    <div className='mx-4 md:mx-auto w-full py-4 lg:py-10 lg:px-4'>
      <DashboardHeader />
      <div className='hidden lg:grid grid-cols-3 py-4 gap-4'>
        <FinancialOverview />
        <ProfileInfo />
      </div>
      <ExploreCampaignsSection />
    </div>
  )
}
