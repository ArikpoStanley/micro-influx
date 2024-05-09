import React from 'react'
import DashboardHeader from './components/DashboardHeader'
import FinancialOverview from './components/FinancialOverview'

export default function Dashboard() {
  return (
    <div className='mx-auto w-full py-10'>
      <DashboardHeader />
      <div className='grid grid-cols-3'>
        <FinancialOverview />
      </div>
    </div>
  )
}
