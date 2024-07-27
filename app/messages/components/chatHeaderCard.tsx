// ChatHeaderCard.tsx
import { Image } from "antd";
import { Button } from "@/components/Button";
import { backArrow, menuIcon } from "@/helpers/svgs";

interface ChatHeaderProps {
  data: {
    campaignTitle: string;
    brandName: string;
    image: string;
  };
  setActiveChat: any;
}

export default function ChatHeaderCard({ data, setActiveChat }: ChatHeaderProps) {
  return (
    <div className="cursor-pointer flex items-center justify-between pr-4 ">
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <button className="minDesktop:hidden" onClick={() => setActiveChat(null)}>
            {backArrow()}
          </button>
          <Image
            src={data.image}
            alt={data.campaignTitle}
            width={60}
            preview={false}
          />
        </div>
        <div className="pb-0 flex flex-col gap-2">
          <p className="text-primary font-bold text-base leading-6">
            {data.campaignTitle}
          </p>
          <p className="text-grayish font-normal text-xs">{data.brandName}</p>
        </div>
      </div>

      <div className="w-36 hidden minDesktop:block">
        <Button label="Submit Report" />
      </div>
      <div className="block minDesktop:hidden">
        <button className="text-primary" onClick={() => console.log('clickity')}>{menuIcon()}</button>
      </div>
    </div>
  );
}
