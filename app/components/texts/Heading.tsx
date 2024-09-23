import React from "react";

import { twMerge } from "tailwind-merge";

type HeadingProps = {
  children: string;
  className?: string;
};

function Heading({ children, className }: HeadingProps) {
  return (
    <p
      className={twMerge(
        "sfPro-display text-[25px] font-medium text-blueDarker",
        className
      )}
    >
      {children}
    </p>
  );
}

export default Heading;
