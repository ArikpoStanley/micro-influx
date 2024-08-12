import React from 'react'
import Image from 'next/image';
import MediumBtn from '@/components/buttons/MediumBtn'
import { ButtonOptionProps } from '@/types';
import { GetStartedBtnOptions } from '@/data/appData';

export default function HeroSection() {

  return (
    <div>
      <Image
        src='/images/heroImg.png'
        alt='Hero Image'
        className='w-full mt-9 hidden minDesktop:block'
        width={1920}
        height={1080}
      />
      <Image
        src='/images/heroMobile.png'
        alt='Hero Image'
        className='w-full mt-4 minDesktop:hidden'
        width={200}
        height={200}
      />
      <div className='-mt-[85px] minDesktop:-mt-56 maxDesktop:-mt-64 flex flex-col gap-4 justify-center items-center w-full minDesktop:max-w-[70%] mx-auto'>
        <p className='text-primary font-semibold bg-[#E7F5FF] py-2 px-4 minDesktop:px-6 rounded-full shadow text-[12px] text-center minDesktop:text-[16px]'>Micro-Influx: Connect, Collaborate, Influence</p>
        <h1 className='text-[30px] fold:text-[35px] midDesktop:text-[48px] maxDesktop:text-[60px]  text-primary font-semibold minDesktop:font-bold text-center'>Your Gateway to Influencer <br className='hidden minDesktop:block' /> Marketing Success</h1>
        <p className='text-[#737373] minDesktop:text-xl text-center'>Discover a world of possibilities with Micro-Influx, where influencers and brands come together for seamless collaborations and impactful marketing campaigns.</p>
        <div className='mt-4'>
          <MediumBtn options={GetStartedBtnOptions} />
        </div>
      </div>
    </div>
  )
}
