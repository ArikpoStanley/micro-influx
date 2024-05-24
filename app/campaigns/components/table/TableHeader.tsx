import { TableHeaderProps } from '@/types'
import React from 'react'

export default function TableHeader({ headers }: { headers: Array<TableHeaderProps> }) {
    return (
        <div className='hidden text-primary font-medium text-left shadow py-4 px-6 minDesktop:grid grid-cols-5 justify-between rounded-t-2xl'>
            <p className='col-span-2'>{headers[0].title}</p>
            {headers.slice(1).map((header, index) => <p className='' key={index}>{header.title}</p>)}
        </div>
    )
}
