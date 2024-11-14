"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import MediumBtn from "@/components/buttons/MediumBtn";
import { GetStartedBtnOptions } from "@/data/appData";
import { InstagramIconColored, YoutubeIconColored } from "@/helpers/svgs";
import Hero from "../../../../public/images/landing_page/Hero.png";
import DottedAvatar from "./DottedAvatar";
import HomeBrandCard from "./HomeBrandCard";
import HomeInfluencerCard from "./HomeInfluencerCard";
import StatsCard from "./StatsCard";
import { avatarVariant, baseVariants, heroManVariant } from "./animConfig";

export default function HeroSection() {
  const rootLandingPageImageSrc = "/images/landing_page";

  return (
    <motion.div
      variants={baseVariants}
      initial="hidden"
      animate="visible"
      className="hero-section relative mt-80"
    >
      <div className="hero-images relative">
        <motion.div
          variants={avatarVariant}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <DottedAvatar
            imageSrc={`${rootLandingPageImageSrc}/circle-1.jpeg`}
            customClassName="hero_circle_right hero_circle"
          />
        </motion.div>

        <motion.div
          variants={avatarVariant}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          <DottedAvatar
            imageSrc={`${rootLandingPageImageSrc}/circle-2.jpeg`}
            customClassName="hero_circle_left hero_circle"
          />
        </motion.div>

        <motion.div
          variants={heroManVariant}
          initial="hidden"
          animate="visible"
        >
          <HeroMan />
        </motion.div>

        <HomeInfluencerCard
          dotPosition="bottom-right"
          image={`${rootLandingPageImageSrc}/ric_home.png`}
          customClassName="hero-left_influencer hero_influencer"
        />

        <HomeInfluencerCard
          dotPosition="top-left"
          image={`${rootLandingPageImageSrc}/female_influencer.png`}
          customClassName="hero-right_influencer hero_influencer"
        />

        <HomeBrandCard
          dotPosition="top-right"
          position="right"
          image={`${rootLandingPageImageSrc}/female_influencer.png`}
          customClassName="hero-left_brand hero_brand"
        />

        <HomeBrandCard
          dotPosition="bottom-left"
          position="left"
          image={`${rootLandingPageImageSrc}/female_influencer.png`}
          customClassName="hero-right_brand hero_brand"
        />

        <StatsCard
          customClassName="stats-left hero_stats left-[150px] left-[10px]"
          delayBy={1}
        >
          <YoutubeIconColored />
        </StatsCard>
        <StatsCard customClassName="stats-right hero_stats" delayBy={2}>
          <InstagramIconColored />
        </StatsCard>
        <StatsCard
          customClassName="stats-right hero_stats hidden stats-right-2"
          delayBy={2}
        >
          <InstagramIconColored />
        </StatsCard>
      </div>
      <div className="hero-header relative mx-auto flex w-full flex-col items-center justify-center gap-4">
        <p className="mt-5 rounded-full bg-[#E7F5FF] px-5 py-2 text-center text-[16px] md:block hidden mr-5 font-semibold text-primary shadow lg:mt-6 minDesktop:px-6 minDesktop:text-[16px]">
          Micro-Influx: Connect, Collaborate, Influence
        </p>
        <h1 className="text-center text-[1.875vw] font-medium leading-[43.2px] text-primary lg:text-[2.5vw] lg:leading-[57.6px] fold:text-[35px] midDesktop:text-[48px]">
          Your Gateway to Influencer <br className="hidden minDesktop:block" />{" "}
          Marketing Success
        </h1>
        <p className="text-center text-[14px] leading-[22.4px] text-[#595959] lg:text-[16px] lg:leading-[25.6px] minDesktop:text-xl">
          Discover a world of possibilities with Micro-Influx, where influencers
          and brands come together for seamless collaborations and impactful
          marketing campaigns.
        </p>
        <div className="mt-4">
          <MediumBtn options={GetStartedBtnOptions} />
        </div>
      </div>
    </motion.div>
  );
}

const HeroMan = () => {
  return (
    <div className="hero_man ">
      <svg className="bg md:block hidden lg:block" width="0" height="0" xmlns="http://www.w3.org/2000/svg" >
        <clipPath id="hero">
          <path d="M255.916 80.9025C278.896 88.1567 303.44 84.0248 326.896 89.5539C353.565 95.8404 377.358 108.792 403.853 115.775C455.548 129.401 532.067 104.22 558.608 150.628C581.887 191.331 500.156 227.51 494.367 274.041C488.735 319.312 563.178 377.765 526.908 405.436C479.807 441.371 411.476 374.971 352.668 382.147C326.834 385.299 314.035 415.769 295.182 433.711C261.187 466.063 241.636 541.845 195.897 531.345C149.674 520.734 178.711 434.385 146.497 399.58C122.613 373.774 66.6012 398.732 46.4724 369.9C27.109 342.166 46.1964 302.355 56.0217 269.988C64.2226 242.972 104.512 225.518 98.6869 197.892C84.7807 131.941 -20.9335 84.6249 3.70844 21.89C23.2715 -27.9149 109.619 25.2236 161.721 37.4147C195.767 45.3808 222.573 70.3774 255.916 80.9025Z" />
        </clipPath>
      </svg>

      <div className="md:block hidden lg:block"></div>
      <div className="image md:block hidden lg:block relative h-[100%] w-[100%] bg-url">
        <Image
          priority
          fill
          objectFit="cover"
          src="/images/landing_page/hero_man.png"
          alt="micro influx hero"
          sizes="(max-width: 768px) 70vw, (max-width: 500px) 70vw"
        />
      </div>
      <Image
            src={Hero}
            alt="Hero mobile"
            fill
            objectFit="contain"
            className="md:hidden "
          />
      <div className="">
  <p className="mt-4 md:hidden absolute top-[74%] left-1/2 transform -translate-x-1/2 z-[100] rounded-full bg-[#E7F5FF] px-1 py-2 text-center text-[14px] md:text-[16px] font-semibold text-primary shadow lg:mt-0 minDesktop:px-6 minDesktop:text-[16px] w-[90%]">
    Micro-Influx: Connect, Collaborate, Influence
  </p>
</div>

      <div className="bg-white1 bg-white top-[130px] absolute md:hidden" ></div>
      <div className="bg-white1 bg-white top-[190px] absolute md:hidden"></div>
      <div className="bg-white md:block hidden lg:block"></div>
    </div>
  );
};
