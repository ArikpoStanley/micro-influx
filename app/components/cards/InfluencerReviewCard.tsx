import { dot, starFill, starOutline } from '@/helpers/svgs'
import { Image } from 'antd'
import React from 'react'

export default function InfluencerReviewCard() {
  return (
    <div className='mb-4 py-4 px-2 border-t'>
        <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2 justify-between'>
              <Image src='/images/oliviaDp.png' height={40} width={40} alt='Influencer display' />
              <div className=''>
                <h6 className='font-bold text-primary'>John Smith</h6>
                <div className='flex items-center gap-2 text-[#595959] font-medium'>
                  <p className=''>Lifestyle Influencer</p>
                  <div>{dot()}</div>
                  <p>Nov 12</p>
                </div>
              </div>
            </div>
            <div className='hidden minDesktop:flex items-center gap-2'>
                {Array(4).fill(0).map((_, index: number) => (<div key={index}>{starFill()}</div>))}
                {Array(1).fill(0).map((_, index: number) => (<div key={index}>{starOutline()}</div>))}
                <p className=''>4.0</p>
            </div>
            <div className='flex minDesktop:hidden items-center gap-2'>
                {Array(1).fill(0).map((_, index: number) => (<div key={index}>{starFill()}</div>))}
                {/* {Array(1).fill(0).map((_, index: number) => (<div key={index}>{starOutline()}</div>))} */}
                <p className=''>4.0</p>
            </div>
        </div>
        <p className='text-[#0D1821] mt-4'>Felis ullamcorper commodo sed turpis urna. Et euismod libero suspendisse nibh eu dignissim. Elementum et dolor elementum egestas id viverra elit nibh dolor. Cras adipiscing vitae enim sed amet pharetra sed viverra vitae. Etiam magna vitae enim et lacus gravida nullam.</p>
    </div>
  )
}
