import { downloadIcon } from '@/helpers/svgs'
import React from 'react'

export default function DownloadReceiptBtn() {
    return (
        <button className='bg-white flex justify-center text-primary py-3 px-4 gap-2 items-center rounded-lg w-full'>
            <div>{downloadIcon()}</div>
            <p className='font-bold text-[12px] minDesktop:text-[16px]'>Download Receipt</p>
        </button>
    )
}
