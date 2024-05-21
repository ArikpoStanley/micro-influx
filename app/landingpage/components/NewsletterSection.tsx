import BigBtn from '@/components/buttons/BigBtn'
import { newsLetterBottom, newsLetterTop } from '@/helpers/svgs'
import React from 'react'

export default function NewsletterSection() {
  return (
    <div className='minDesktop:max-w-[1024px] minDesktop:mx-auto minDesktop:h-[464px] -mx-4 bg-primary minDesktop:rounded-[40px] text-white relative overflow-hidden flex flex-col items-center gap-10 minDesktop:gap-20 justify-center px-8 py-10 minDesktop:px-36'>
        <div className='absolute hidden minDesktop:block top-0 right-0'>{newsLetterTop('large')}</div>
        <div className='absolute minDesktop:hidden top-0 right-0'>{newsLetterTop('small')}</div>
        <div className='absolute hidden minDesktop:block left-0 bottom-0'>{newsLetterBottom("large")}</div>
        <div className='absolute minDesktop:hidden left-0 bottom-0'>{newsLetterBottom("small")}</div>

        <div className='text-center'>
            <h3 className='text-3xl minDesktop:text-5xl font-medium mb-8'>Join Our Newsletter</h3>
            <p className='text-sm midDesktop:text-xl'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris</p>
        </div>

        <div className='w-full h-[60px] hidden minDesktop:flex bg-white rounded-full py-[2px] pr-[2px] '>
            <input type="email" placeholder='Venenatis praesent lectus mauri' className='h-full w-full rounded-full pl-6 focus:outline-none text-grayish' />
            <BigBtn options={{name: 'Subscribe', path: '/subscribe', type: 'secondary'}} />
        </div>

        {/* Mobile Input */}
        <div className='w-full h-[60px] minDesktop:hidden bg-white rounded-full py-[2px] pr-[2px]'>
            <input type="email" placeholder='Venenatis praesent lectus mauri' className='h-full w-full rounded-full pl-6 focus:outline-none text-grayish' />
        </div>
            <div className='mx-auto w-fit -mt-4 minDesktop:hidden'>
              <BigBtn options={{name: 'Subscribe', path: '/subscribe', type: 'secondary'}} />
            </div>
    </div>
  )
}
