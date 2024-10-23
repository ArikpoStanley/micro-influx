"use client";

import React from "react";

import { motion } from "framer-motion";

import WhyCard from "@/components/cards/WhyCard";
import { whys } from "@/data/appData";

import { whySectionVariant } from "./animConfig";

export default function WhySection() {
  return (
    <div>
      <div className="mb-8 flex max-w-[1300px] flex-col gap-4 text-center minDesktop:text-left">
        <h4 className="font-neue lg:text-[32px] text-[24px] font-medium text-primary minDesktop:text-4xl">
          Why Choose Us
        </h4>
        <p className="text-base lg:text-[16px] text-[14px] text-[#595959] minDesktop:w-7/12 minDesktop:text-xl">
          At Micro Influx, we pride ourselves on being the catalyst for
          extraordinary brand-influencer partnerships. Our commitment to
          excellence sets us apart, and here&apos;s why you should choose us
        </p>
      </div>
      <div className="mx-auto  grid justify-center gap-6 minDesktop:grid-cols-2 midDesktop:grid-cols-3 maxDesktop:grid-cols-4">
        {whys.map((why, idx) => (
          <motion.div
            variants={whySectionVariant}
            initial="hidden"
            custom={idx}
            whileInView="visible"
            className=""
            key={idx}
          >
            <WhyCard key={idx} why={why} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
