import React from 'react'

export default function TableHeader({headers}: {headers: Array<string>}) {
    return (
        <div className='text-primary font-medium text-left shadow py-4 px-6 flex justify-between rounded-t-2xl'>
            {headers.map((header, index) => <p className='' key={index}>{header}</p>)}
        </div>
    )
}
