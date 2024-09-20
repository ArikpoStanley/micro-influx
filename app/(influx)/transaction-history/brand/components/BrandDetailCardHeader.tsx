// ChatHeaderCard.tsx
import { Image } from "antd";

import { Button } from "@/components/Button";

interface BrandDetailProps {
  data: {
    influencer: string;
    influencerNumber: string;
  };
}

export default function BrandDetailCardHeader({ data }: BrandDetailProps) {
  return (
    <div className="flex cursor-pointer items-center justify-between px-2 pl-4">
      <p className="text-2xl font-medium leading-6 text-primary">
        {data.influencer}
      </p>

      <div>
        <h1 className="text-base font-normal text-blueDarker">
          {data.influencerNumber}
        </h1>
      </div>
    </div>
  );
}
