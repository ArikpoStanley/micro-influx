import { FinanceProps } from '@/app/types'
import React from 'react'

export default function Finance({ finance }: {finance: FinanceProps}) {
  return (
    <div className='text-white my-7'>
        <p className='text-[13px]'>{finance.title}</p>
        <h2 className='text-[39px] font-medium'>{finance.amount}</h2>
    </div>
  )
}
