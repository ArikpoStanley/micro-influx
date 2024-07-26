// ChatHeaderCard.tsx
import { Image } from "antd";
import { Button } from "@/components/Button";

interface ChatHeaderProps {
  data: {
    campaignTitle: string;
    brandName: string;
    image: string;
  };
}

export default function ChatHeaderCard({ data }: ChatHeaderProps) {
  return (
    <div className="cursor-pointer flex items-center justify-between pr-4 ">
      <div className="flex items-center gap-2">
        <Image
          src={data.image}
          alt={data.campaignTitle}
          width={60}
          preview={false}
        />
        <div className="pb-0 flex flex-col gap-2">
          <p className="text-primary font-bold text-base leading-6">
            {data.campaignTitle}
          </p>
          <p className="text-grayish font-normal text-xs">{data.brandName}</p>
        </div>
      </div>

      <div className="w-36">
            <Button label="submit report" />
          </div>
    </div>
  );
}
