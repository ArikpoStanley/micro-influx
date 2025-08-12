"use client";

import React from "react";

import { motion } from "framer-motion";
import { socialIcons } from "@/data/appData";

import SocialIcon from "./socialIcon";

export default function Footer() {
  const socialVariants = {
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
    hidden: { opacity: 0, y: 5 },
  };
  return (
    <div className="mt-28 w-inherit" id="contact-us">
      <div className="mb-12 md:grid grid-cols-2 gap-8 minDesktop:grid">
        <div className="w-full ipadMiniAbove:max-w-[300px]">
          <h3 className="mb-2 w-fit lg:text-[32px] text-[20px] font-black lg:text-[#0A7ACB] text-[#053559] minDesktop:text-[40px]">
            Micro-Influx
          </h3>
          <p className="text-whiteDarker w-full lg:text-[16px] text-[14px]">
            Influencers, showcase your unique style and achievements with
            personalized profiles that highlight your reach, engage
          </p>
          <div className="mb-14 mt-5 flex gap-[16px] minDesktop:mt-7">
            {socialIcons.map((icon, idx) => (
              <motion.div
                variants={socialVariants}
                initial={"hidden"}
                custom={idx}
                whileInView={"animate"}
                whileHover={{ scale: 1.2 }}
                key={idx}
              >
                <SocialIcon icon={icon} />
              </motion.div>
            ))}
          </div>
        </div>
        <div className="w-full">
          <h5 className="mb-6 lg:text-2xl text-[16px] lg:font-normal font-semibold text-whiteDarker">Resources</h5>
          <div className="midDesktop:text-md flex flex-col leading-[8px] justify-between gap-[8px] font-sf font-medium text-whiteDarker minDesktop:flex-row">
            <a href="#">Plugin horizontal</a>
            <br />
            <a href="#">Figjam align</a>
            <br />
            <a href="#">Prototype duplicate</a>
            <br />
          </div>
        </div>
      </div>

     
    </div>
  );
}
