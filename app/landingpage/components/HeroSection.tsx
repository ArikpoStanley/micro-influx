import MediumBtn from '@/components/buttons/MediumBtn'
import { ButtonOptionProps } from '@/types';
import React from 'react'
import { GetStartedBtnOptions } from '@/data/appData';

export default function HeroSection() {

  return (
    <div>
      <img src='/images/heroImg.png' alt='Hero Image' className='w-full mt-9' />
      <div className='-mt-44 minDesktop:-mt-56 maxDesktop:-mt-64 flex flex-col gap-4 justify-center items-center max-w-[70%] mx-auto'>
        <p className='text-primary font-semibold bg-[#E7F5FF] py-2 px-6 rounded-full shadow'>Micro-Influx: Connect, Collaborate, Influence</p>
        <h1 className='text-[36px] midDesktop:text-[48px] maxDesktop:text-[60px]  text-primary font-bold text-center'>Your Gateway to Influencer <br /> Marketing Success</h1>
        <p className='text-[#737373] xl:text-xl text-center'>Discover a world of possibilities with Micro-Influx, where influencers and brands come together for seamless collaborations and impactful marketing campaigns.</p>
        <div className='mt-4'>
          <MediumBtn options={GetStartedBtnOptions} />
        </div>
      </div>
    </div>
  )
}
