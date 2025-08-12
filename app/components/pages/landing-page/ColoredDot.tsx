"use client";

import React from "react";

import { motion } from "framer-motion";

export type GreenOrBlue = "green" | "blue";
type ColoredDotProps = {
  color: GreenOrBlue;
  size: number;
};
const ColoredDot = ({ size, color }: ColoredDotProps) => {
  const dotColor = color === "green" ? "#00F4BA" : "#0D98FE";

  return (
    <motion.div
      animate={{
        scale: [1, 1.15, 1],
        transition: {
          duration: 3,
          ease: "backInOut",
          repeat: Infinity,
        },
      }}
      whileHover={{ scale: 1.2 }}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: dotColor,
      }}
    ></motion.div>
  );
};

export default ColoredDot;
