import { caautionIcon, campaignIcon, downloadIcon } from '@/helpers/svgs'
import { CampaignProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function CampaignReciept({ campaign }: { campaign: CampaignProps}) {
  return (
    <div className='bg-[url("/images/financialOverviewBG.png")] bg-cover text-white p-6 rounded-2xl'>
        <div className="flex justify-between pb-6 border-b border-[#0A72BF]">
            <p className='text-xl font-bold'>Transaction Receipt</p>
            <button className='bg-white flex text-primary py-3 px-4 gap-2 items-center rounded-lg'>
                <div>{downloadIcon()}</div>
                <p className='font-semibold'>Download Receipt</p>
            </button>
        </div>

        <div className='flex flex-col gap-4 text-xl py-5 border-b border-[#0A72BF]'>
            <div className='flex gap-2'>
                <p>Transaction ID:</p>
                <p className='font-bold'>GhJkLmNpQrStUvWxYzAbCdEf</p>
            </div>
             <div className='flex gap-2'>
                <p>Transaction Method:</p>
                <p className='font-bold'>Escrow</p>
            </div>
            <div className='flex gap-2'>
                <p>Transaction Date:</p>
                <p className='font-bold'>12th August, 2024</p>
            </div>
        </div>

        <div className='flex justify-between text-xl py-5 border-b border-[#0A72BF]'>
            <div className='flex flex-col gap-2'>
                <p>Campaign Title</p>
                <p className='font-bold'>{campaign.title}</p>
            </div>
             <div className='flex flex-col gap-2'>
                <p>Total Amount</p>
                <p className='font-bold'>{campaign.fee}</p>
            </div>
            <div className='flex flex-col gap-2'>
                <p>Start Date:</p>
                <p className='font-bold'>{campaign.date}</p>
            </div>
            <div className='flex flex-col gap-2'>
                <p>End Date:</p>
                <p className='font-bold'>{campaign.date}</p>
            </div>
        </div>

        <div className='flex pt-4 gap-2 items-center'>
            <Image src='/images/caution.png' width={16} height={16} alt='Caution sign' className='w-[16px] h-[16px]' />
            <p>Need a Refund? <a href='' className='text-[#0D98FE] font-medium'>Contact Us</a> and follow the Instructions to get a refund</p>
        </div>
    </div>
  )
}
