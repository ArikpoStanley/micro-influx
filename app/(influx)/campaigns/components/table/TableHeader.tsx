import { TableHeaderProps } from '@/types'
import React from 'react'

export default function TableHeader({ headers }: { headers: Array<TableHeaderProps> }) {
    return (
        <div className='hidden text-primary font-medium text-left shadow py-4 px-6 minDesktop:grid grid-cols-5 justify-between rounded-t-2xl'>
            <p className='col-span-2'>{headers[0].title}</p>
            <p>Date</p>
            <p>Status</p>
            <p className='minDesktop:pl-14'>Campaign fee</p>
        </div>
    )
}
