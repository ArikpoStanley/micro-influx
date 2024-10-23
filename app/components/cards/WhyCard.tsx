import Image from "next/image";
import React from "react";

import { WhyProps } from "@/types";

export default function WhyCard({ why }: { why: WhyProps }) {
  return (
    <div className="group lg:px-[32px] px-[16px] lg:py-[40px] py-[16px] lg:text-[16px] text-[14px] flex flex-col items-start gap-4 rounded-2xl border bg-blueDarker p-6 text-center transition-all ease-out hover:-translate-y-[4px] hover:bg-blueDarker md:items-center md:text-center minDesktop:min-h-[410px] minDesktop:items-start minDesktop:bg-white minDesktop:px-8 minDesktop:py-12 minDesktop:text-left">
      <Image
        src="/images/whyIcon.png"
        height={40}
        width={40}
        alt="Pattern design"
        className="hidden minDesktop:block minDesktop:group-hover:hidden"
      />
      <Image
        src="/images/whyIconActive.png"
        height={40}
        width={40}
        alt="Pattern design"
        className="minDesktop:hidden minDesktop:group-hover:block"
      />
      <h5 className="text-start lg:text-[18px] text-[16px] font-medium text-white transition-all group-hover:text-white minDesktop:text-blueDarker">
        {why.title}
      </h5>
      <p className="text-start font-thin text-white transition-all group-hover:text-white minDesktop:text-whiteDarker">
        {why.description}
      </p>
    </div>
  );
}
