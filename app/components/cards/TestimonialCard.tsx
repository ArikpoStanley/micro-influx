import { starFill, starOutline } from '@/helpers/svgs'
import { TestimonialProps } from '@/types'
import React from 'react'

export default function TestimonialCard({testimonial}: {testimonial: TestimonialProps}) {
  return (
    <li className='p-8 w-[370px] border hover:border-0 rounded-2xl hover:shadow-lg flex-shrink-0 my-4'>
        <div className='flex justify-between items-center'>
            <p className='font-bold'>{testimonial.name}</p>
            <div className='flex'>
                {Array(testimonial.rating).fill(0).map((_, index: number) => (<div key={index}>{starFill()}</div>))}
                {Array(5 - testimonial.rating).fill(0).map((_, index: number) => (<div key={index}>{starOutline()}</div>))}
            </div>
        </div>
        <p className='text-[#1E1E1E] mt-1'>{testimonial.country}</p>
        <p className='mt-4 text-grayish'>{testimonial.review}</p>
    </li>
  )
}
