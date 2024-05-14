import { dot, linkIcon } from '@/app/helpers/svgs'
import React from 'react'
import Finance from './Finance'
import { FinanceOverview } from '@/app/data/dummyDatas'

export default function FinancialOverview() {
  return (
    <div className='col-span-2 py-4 px-6 bg-[url("/images/financialOverviewBG.png")] bg-cover rounded-2xl gap-4'>
        <div className='flex items-center justify-between border-b pb-2'>
            <h6 className='text-white text-xl font-medium'>Financial Overview</h6>
            <div className='flex items-center justify-between gap-3 text-[#E9E9E9] text-lg'>
                <a href="#">View all campaigns</a>
                {linkIcon()}
            </div>
        </div>
        <div className='grid grid-cols-3'>
          {FinanceOverview.map((finance, idx) => <Finance finance={finance} key={idx} />)}
        </div>
        <div className='flex gap-2 text-white text-[16px]'>
          <h4 className='font-bold'>January Summary:</h4>
          <div className='flex gap-2 items-center'>
            <p>Total Fund in Escrow</p>
            {dot()}
            <p className='font-bold'>$350</p>
          </div>
          <div className='flex gap-2 items-center'>
            <p>Total Income</p>
            {dot()}
            <p className='font-bold'>$850</p>
          </div>
        </div>
    </div>
  )
}
