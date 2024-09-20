// ChatHeaderCard.tsx
import { useState } from "react";

import { Image } from "antd";

import { Button } from "@/components/Button";
import { backArrow, menuIcon } from "@/helpers/svgs";

interface ChatHeaderProps {
  data: {
    campaignTitle: string;
    brandName: string;
    image: string;
  };
  showModal: () => void;
}

export default function BrandHeaderCard({ data, showModal }: ChatHeaderProps) {
  return (
    <div className="flex cursor-pointer items-center justify-between pr-4">
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <button className="minDesktop:hidden">{backArrow()}</button>
          <Image
            src={data.image}
            alt={data.campaignTitle}
            width={60}
            preview={false}
          />
        </div>
        <div className="flex flex-col gap-2 pb-0">
          <p className="text-base font-bold leading-6 text-primary">
            {data.campaignTitle}
          </p>
          <p className="text-xs font-normal text-grayish">{data.brandName}</p>
        </div>
      </div>

      <div className="hidden w-[185px] minDesktop:block">
        <Button label="Preview Campaign Report" onClick={showModal} />
      </div>
      <div className="block minDesktop:hidden">
        <button className="text-primary" onClick={showModal}>
          {menuIcon()}
        </button>
      </div>
    </div>
  );
}
