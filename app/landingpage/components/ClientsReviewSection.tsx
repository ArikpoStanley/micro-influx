'use client'

import TestimonialCard from '@/components/cards/TestimonialCard'
import { testimonials } from '@/data/dummyDatas'
import { backArrow } from '@/helpers/svgs'
import Image from 'next/image'
import React, { useRef } from 'react'

export default function ClientsReviewSection() {
    const testimonialsRef = useRef<HTMLUListElement>(null);

    return (
        <div className='relative'>
            <Image src='/images/clientsReview.png' width={393} height={247} alt='Clients Review design' className='absolute -top-56 -ml-10 hidden minDesktop:block' />
            <div className='max-w-[600px] xl:max-w-[712px] text-center mx-auto mt-6'>
                <h4 className='text-primary text-3xl minDestop:text-4xl midDesktop:text-5xl font-semibold mb-4'>Clients Review</h4>
                <p className='text-grayish'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris</p>
            </div>
            <div className='relative'>
                <button onClick={() => {
                    if (testimonialsRef.current) {
                        testimonialsRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                    }
                }} className='hidden minDesktop:flex absolute top-[50%] translate-y-[-50%] items-center justify-center shadow-md rounded-full w-16 h-16'>{backArrow()}
                </button>
                <ul className='flex gap-4 mt-10 items-center minDesktop:mt-20 overflow-y-auto scrollbar-none p-4 minDesktop:ml-24' ref={testimonialsRef}>
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} />
                    ))}
                </ul>
            </div>
        </div>
    )
}
