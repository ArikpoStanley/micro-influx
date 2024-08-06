import DownloadReceiptBtn from '@/components/buttons/DownloadReceiptBtn'
import { CampaignProps } from '@/types'
import Image from 'next/image'
import React from 'react'

export default function CampaignReciept({ campaign }: { campaign: CampaignProps }) {
    return (
        <div className='bg-[url("/images/financialOverviewBG.png")] bg-cover text-white p-6 rounded-2xl'>
            <div className="flex justify-center minDesktop:justify-between pb-6 border-b border-[#0A72BF]">
                <p className='text-xl font-bold'>Transaction Receipt</p>
                <div className='hidden minDesktop:block'>
                    <DownloadReceiptBtn />
                </div>
            </div>

            <div className='flex flex-col gap-4 text-[11px] fold:text-[13px] minDesktop:text-xl py-5 border-b border-[#0A72BF]'>
                <div className='flex gap-2'>
                    <p className='minDesktop:text-lg'>Transaction ID:</p>
                    <p className='font-bold'>GhJkLmNpQrStUvWxYzAbCdEf</p>
                </div>
                <div className='flex gap-2'>
                    <p className='minDesktop:text-lg'>Transaction Method:</p>
                    <p className='font-bold'>Escrow</p>
                </div>
                <div className='flex gap-2'>
                    <p className='minDesktop:text-lg'>Transaction Date:</p>
                    <p className='font-bold'>12th August, 2024</p>
                </div>
            </div>

            <div className='flex flex-col minDesktop:flex-row gap-y-5 justify-between text-xl py-5 border-b border-[#0A72BF]'>
                <div className='flex flex-col gap-2'>
                    <p>Campaign Title</p>
                    <p className='font-bold'>{campaign.title}</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <p>Total Amount</p>
                    <p className='font-bold'>{campaign.fee}</p>
                </div>
                <div className='minDesktop:flex flex-col gap-2 hidden'>
                    <p>Start Date:</p>
                    <p className='font-bold'>{campaign.date}</p>
                </div>
                <div className='hidden minDesktop:flex flex-col gap-2'>
                    <p>End Date:</p>
                    <p className='font-bold'>{campaign.date}</p>
                </div>

                <div className='minDesktop:hidden flex justify-between'>
                    <div className='flex flex-col gap-2'>
                        <p>Start Date:</p>
                        <p className='font-bold'>{campaign.date}</p>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <p>End Date:</p>
                        <p className='font-bold'>{campaign.date}</p>
                    </div></div>
            </div>

            <div className='minDesktop:hidden'>
                <DownloadReceiptBtn />
            </div>

            <div className='flex pt-4 gap-2 minDesktop:items-center'>
                <Image src='/images/caution.png' width={16} height={16} alt='Caution sign' className='w-[16px] h-[16px]' />
                <p className='text-[10px] minDesktop:text-base text-center'>Need a Refund? <a href='' className='text-[#0D98FE] font-medium'>Contact Us</a> and follow the Instructions to get a refund</p>
            </div>
        </div>
    )
}
