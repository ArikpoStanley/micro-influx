"use client";

import Image from "next/image";
import React from "react";

import { motion } from "framer-motion";
import { Moirai_One } from "next/font/google";

import HowCard from "@/components/cards/HowCard";
import { hows } from "@/data/appData";
import { HowProps } from "@/types";

export default function HowSection() {
  const howVariant = {
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: i * 0.5 },
    }),
    hidden: { opacity: 0, y: 8 },
  };
  return (
    <div
      className="max-w-full grid-cols-2 items-center minDesktop:grid"
      id="how-it-works"
    >
      <Image
        src="/images/howImg.png"
        alt="How it works"
        width={700}
        height={561}
        className="mx-auto mb-20 minDesktop:mx-0 minDesktop:-ml-10 minDesktop:mb-0"
      />
      <div className="mx-auto text-center minDesktop:max-w-[400px] minDesktop:text-start">
        <h3 className="mb-8 text-3xl font-normal text-primary midDesktop:text-4xl">
          How It Works
        </h3>
        <div className="flex flex-col gap-10 midDesktop:gap-8">
          {hows.map((how: HowProps, index: number) => (
            <motion.div
              variants={howVariant}
              initial={"hidden"}
              whileInView={"visible"}
              custom={index}
              key={index}
            >
              <HowCard how={how} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
