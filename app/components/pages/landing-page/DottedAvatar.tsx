"use client";

import Image from "next/image";
import React from "react";

import { motion, useAnimate } from "framer-motion";

import { cn } from "@/helpers/utility";

import ColoredDot from "./ColoredDot";

const DottedAvatar = ({
  imageSrc,
  customClassName,
}: {
  imageSrc: string;
  customClassName?: string;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      className={cn("relative h-[48px] w-[48px] rounded-full", customClassName)}
    >
      <div className="h-full w-full overflow-hidden rounded-full">
        <Image
          src={imageSrc}
          alt="Avatar"
          fill
          objectFit="cover"
          className="rounded-full"
        />
      </div>
      <div className="absolute right-[0px] top-[0px]">
        <ColoredDot color="blue" size={10} />
      </div>
    </motion.div>
  );
};

export default DottedAvatar;
