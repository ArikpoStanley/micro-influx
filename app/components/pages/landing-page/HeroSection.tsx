'use client'
import MediumBtn from '@/components/buttons/MediumBtn'
import React from 'react'
import { GetStartedBtnOptions } from '@/data/appData';
import { motion } from 'framer-motion'
import HomeInfluencerCard from './HomeInfluencerCard';
import HomeBrandCard from './HomeBrandCard';
import Image from 'next/image';
import DottedAvatar from './DottedAvatar';
import StatsCard from './StatsCard';
import { InstagramIconColored, YoutubeIconColored } from '@/helpers/svgs';

export default function HeroSection() {
  const rootLandingPageImageSrc = '/images/landing_page'
  /**
   * Animation plan
   * dotted avatars stagger in y axis
   * followed by influencer cards x axis
   * followed by brand cards x axis
   * followed by stats cards y axis
   * man comes up in between all of this
   */
  let baseDelay = 0.3;
  const baseVariants = {
    visible: { opacity: 1, y: 0, transition: { duration: 1, } },
    hidden: { opacity: 0, y: 10 },
  }
  const heroVariants = {
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut', delay: baseDelay } },
    hidden: { opacity: 0, y: -15 },
  }
  const avatarVariant = {
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 1, ease: 'easeInOut', delay: i * baseDelay } }),
    hidden: { opacity: 0, y: 10 },
  }
  return (
    <motion.div variants={baseVariants} initial="hidden" animate="visible" className='relative mt-5'>
      <div className="hero-images relative ipadMiniAbove:h-[60vh]">
        <motion.div variants={avatarVariant} initial="hidden" animate="visible" custom={3}>
          <DottedAvatar imageSrc={`${rootLandingPageImageSrc}/circle-1.jpeg`} customClassName='hero_circle_right hero_circle' />
        </motion.div>

        <motion.div variants={avatarVariant} initial="hidden" animate="visible" custom={2}>
          <DottedAvatar imageSrc={`${rootLandingPageImageSrc}/circle-2.jpeg`} customClassName='hero_circle_left hero_circle' />
        </motion.div>

        <motion.div variants={heroVariants} initial="hidden" animate="visible">
          <HeroMan />
        </motion.div>

        <HomeInfluencerCard dotPosition='bottom-right' image={`${rootLandingPageImageSrc}/ric_home.png`} customClassName="hero-left_influencer hero_influencer ipadMiniAbove:flex ipadMiniAbove:flex-col" />

        <HomeInfluencerCard dotPosition='top-left' image={`${rootLandingPageImageSrc}/female_influencer.png`} customClassName="hero-right_influencer hero_influencer ipadMiniAbove:flex ipadMiniAbove:flex-col" />

        <HomeBrandCard dotPosition='top-right' position='right' image={`${rootLandingPageImageSrc}/female_influencer.png`} customClassName="hero-left_brand hero_brand tablet:flex tablet:flex-col tablet:top-[200px]" />

        <HomeBrandCard dotPosition='bottom-left' position='left' image={`${rootLandingPageImageSrc}/female_influencer.png`} customClassName="hero-right_brand hero_brand tablet:flex tablet:flex-col tablet:top-[20px]" />

        <StatsCard customClassName='stats-left hero_stats' count={1}>
          <YoutubeIconColored />
        </StatsCard>
        <StatsCard customClassName='stats-right hero_stats' count={2}>
          <InstagramIconColored />
        </StatsCard>
      </div>
      <div className='-mt-[200px] ipadMiniAbove:-mt-[300px] maxDesktop:-mt-[350px] flex flex-col gap-4 justify-center items-center w-full ipadMiniAbove:max-w-[70%] mx-auto relative'>
        <p className='text-primary font-semibold bg-[#E7F5FF] py-2 px-4 minDesktop:px-6 rounded-full shadow text-[12px] text-center minDesktop:text-[16px]'>Micro-Influx: Connect, Collaborate, Influence</p>
        <h1 className='text-[30px] fold:text-[35px] midDesktop:text-[48px] maxDesktop:text-[60px]  text-primary text-center'>Your Gateway to Influencer <br className='hidden minDesktop:block' /> Marketing Success</h1>
        <p className='text-[#737373] minDesktop:text-xl text-center'>Discover a world of possibilities with Micro-Influx, where influencers and brands come together for seamless collaborations and impactful marketing campaigns.</p>
        <div className='mt-4'>
          <MediumBtn options={GetStartedBtnOptions} />
        </div>
      </div>
    </motion.div>
  )
}

const HeroMan = () => {
  return <div className="hero_man ipadMiniAbove:w-[600px] ipadMiniAbove:h-[610px] w-[400px] h-[400px]">
    <svg width='0' height='0' xmlns="http://www.w3.org/2000/svg">
      <clipPath id="hero">
        <path d="M255.916 80.9025C278.896 88.1567 303.44 84.0248 326.896 89.5539C353.565 95.8404 377.358 108.792 403.853 115.775C455.548 129.401 532.067 104.22 558.608 150.628C581.887 191.331 500.156 227.51 494.367 274.041C488.735 319.312 563.178 377.765 526.908 405.436C479.807 441.371 411.476 374.971 352.668 382.147C326.834 385.299 314.035 415.769 295.182 433.711C261.187 466.063 241.636 541.845 195.897 531.345C149.674 520.734 178.711 434.385 146.497 399.58C122.613 373.774 66.6012 398.732 46.4724 369.9C27.109 342.166 46.1964 302.355 56.0217 269.988C64.2226 242.972 104.512 225.518 98.6869 197.892C84.7807 131.941 -20.9335 84.6249 3.70844 21.89C23.2715 -27.9149 109.619 25.2236 161.721 37.4147C195.767 45.3808 222.573 70.3774 255.916 80.9025Z" />
      </clipPath>
    </svg>
    <div className="bg"></div>
    <div className="image relative w-[100%] h-[100%]">
      <Image priority fill objectFit='cover' src='/images/landing_page/hero_man.png' alt='micro influx hero' />
    </div>
    <div className="bg-white"></div>
  </div>
}
