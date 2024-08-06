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
    <div className="cursor-pointer flex items-center justify-between px-2 pl-4 ">
      <p className="text-primary font-medium text-2xl leading-6">
        {data.influencer}
      </p>

      <div>
        <h1 className="text-blueDarker font-normal text-base">
          {data.influencerNumber}
        </h1>
      </div>
    </div>
  );
}
