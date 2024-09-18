import { FinanceProps } from '@/types'
import React from 'react'

export default function Finance({ finance }: {finance: FinanceProps}) {
  return (
    <div className='text-white my-7'>
        <p className='text-sm font-normal'>{finance.title}</p>
        <h2 className='text-2xl font-medium'>{finance.amount}</h2>
    </div>
  )
}
