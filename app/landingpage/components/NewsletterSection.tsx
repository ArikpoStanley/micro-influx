import BigBtn from '@/components/buttons/BigBtn'
import { newsLetterBottom, newsLetterTop } from '@/helpers/svgs'
import React from 'react'

export default function NewsletterSection() {
  return (
    <div className='max-w-[1024px] mx-auto h-[464px] bg-primary rounded-[40px] text-white relative overflow-hidden flex flex-col items-center gap-20 justify-center px-36'>
        <div className='absolute top-0 right-0'>{newsLetterTop()}</div>
        <div className='absolute left-0 bottom-0'>{newsLetterBottom()}</div>

        <div className='text-center'>
            <h3 className='text-5xl font-medium mb-8'>Join Our Newsletter</h3>
            <p className='midDesktop:text-xl'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris</p>
        </div>

        <div className='w-full h-[60px] flex bg-white rounded-full py-[2px] pr-[2px]'>
            <input type="email" placeholder='Venenatis praesent lectus mauri' className='h-full w-full rounded-full pl-6 focus:outline-none text-grayish' />
            <BigBtn options={{name: 'Subscribe', path: '/subscribe', type: 'secondary'}} />
        </div>
    </div>
  )
}
