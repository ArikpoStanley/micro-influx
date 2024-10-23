"use client";

import Image from "next/image";
import React from "react";

import { motion } from "framer-motion";

import MediumBtn from "@/components/buttons/MediumBtn";
import { GetStartedBtnOptions } from "@/data/appData";

export default function CTASection() {
  const ctaVariant = {
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: i * 0.14 },
    }),
    hidden: { opacity: 0, y: 8 },
  };
  return (
    <motion.div
      variants={ctaVariant}
      initial="initial"
      whileInView="visible"
      className="grid-cols-2 items-center minDesktop:grid"
    >
      <Image
        src="/images/CTA.png"
        alt="Call to action"
        width={517}
        height={677}
        className="mx-auto mb-10 minDesktop:hidden"
      />
      <motion.div
        variants={ctaVariant}
        initial="hidden"
        custom={1}
        whileInView={"visible"}
        className="mx-auto flex max-w-[450px] flex-col items-center gap-4 text-center minDesktop:mx-0 minDesktop:items-start minDesktop:text-left"
      >
        <motion.h4
          variants={ctaVariant}
          initial="hidden"
          custom={2}
          whileInView={"visible"}
          className="lg:text-3xl text-[24px] font-medium lg:font-normal leading-none text-primary minDesktop:text-4xl midDesktop:text-5xl"
        >
          Create Campaign
        </motion.h4>
        <motion.p
          variants={ctaVariant}
          initial="hidden"
          custom={3}
          whileInView={"visible"}
          className="lg:text-[16px] text-[13.5px] leading-[22.4px] lg:leading-[25px] text-[#595959] minDesktop:text-[20px] minDesktop:text-base minDesktop:leading-[32px]"
        >
          Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
          justo scelerisque donec venenatis volutpat.Venenatis mauris justo
          scelerisque donec venenatis volutpat.
        </motion.p>
        <motion.div
          variants={ctaVariant}
          initial="hidden"
          custom={4}
          whileInView={"visible"}
        >
          <MediumBtn options={GetStartedBtnOptions} />
        </motion.div>
      </motion.div>
      <Image
        src="/images/CTA.png"
        alt="Call to action"
        width={517}
        height={677}
        className="mx-auto hidden minDesktop:block"
      />
    </motion.div>
  );
}
