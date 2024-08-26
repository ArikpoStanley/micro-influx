import { starFill, starOutline } from '@/helpers/svgs'
import { TestimonialProps } from '@/types'
import React from 'react'

export default function TestimonialCard({ testimonial }: { testimonial: TestimonialProps }) {
  return (
    <li className='font-sf p-6 minDesktop:p-8 w-[300px] fold:w-[322px] minDesktop:w-[370px] border hover:border-transparent transition ease-out rounded-2xl hover:shadow-xl hover:-translate-y-[2px] flex-shrink-0 my-4'>
      <div className='flex justify-between items-center'>
        <p className='font-bold text-blueNormal'>{testimonial.name}</p>
        <div className='hidden minDesktop:flex'>
          {Array(testimonial.rating).fill(0).map((_, index: number) => (<div key={index}>{starFill()}</div>))}
          {Array(5 - testimonial.rating).fill(0).map((_, index: number) => (<div key={index}>{starOutline()}</div>))}
        </div>
      </div>
      <p className='text-whiteDarker mt-1'>{testimonial.country}</p>
      <p className='mt-4 text-whiteDarker'>{testimonial.review}</p>
      <div className='flex minDesktop:hidden mt-4'>
        {Array(testimonial.rating).fill(0).map((_, index: number) => (<div key={index}>{starFill()}</div>))}
        {Array(5 - testimonial.rating).fill(0).map((_, index: number) => (<div key={index}>{starOutline()}</div>))}
      </div>
    </li>
  )
}
