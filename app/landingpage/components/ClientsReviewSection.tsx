import Image from 'next/image'
import React from 'react'

export default function ClientsReviewSection() {
    return (
        <div className='relative'>
            <Image src='/images/clientsReview.png' width={393} height={247} alt='Clients Review design' className='absolute -top-56 -ml-10' />
            <div className='max-w-[600px] xl:max-w-[712px] text-center mx-auto'>
                <h4 className='text-primary text-4xl xl:text-5xl font-medium mb-4'>Clients Review</h4>
                <p className='text-grayish'>Venenatis praesent lectus mauris turpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat.Venenatis mauris</p>
            </div>
        </div>
    )
}
