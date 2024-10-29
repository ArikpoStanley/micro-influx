"use client";

import React from "react";

import { motion } from "framer-motion";

import { socialIcons } from "@/data/appData";
import { languages, legals } from "@/data/appData";
import { languageIcon } from "@/helpers/svgs";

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
      <div className="mb-12 grid-cols-2 gap-8 minDesktop:grid">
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
      <div className="-mx-4 flex flex-col items-start justify-between gap-y-10 bg-blueish lg:p-10 p-4 minDesktop:flex-row">
        <div className="">
          <div className="mb-2 flex items-center gap-2">
            {languageIcon()}
            <h6 className="text-primary midDesktop:text-xl">Choose Language</h6>
          </div>
          <div className="flex gap-8 font-thin xl:gap-10">
            {languages.map((language, idx) => (
              <button
                className={
                  language.active ? "text-[#0D98FE]" : "text-[#999999]"
                }
                key={idx}
              >
                {language.name}
              </button>
            ))}
          </div>
        </div>
        <div className="">
          <h6 className="mb-4 text-primary midDesktop:text-xl">Legal</h6>
          <div className="flex gap-8 font-thin xl:gap-10">
            {legals.map((link, idx) => (
              <button className={"text-[#999999]"} key={idx}>
                {link.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
