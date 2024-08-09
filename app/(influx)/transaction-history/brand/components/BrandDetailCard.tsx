// ChatHeaderCard.tsx
import { Image } from "antd";
import { Button } from "@/components/Button";

interface BrandCardProps {
  data: {
    influencerName: string;
    niche: string;
    image: string;
    price: string;
  };
}

export default function BrandDetailCard({ data }: BrandCardProps) {
  return (
    <div className="cursor-pointer flex items-center justify-between px-2 border-b-[0.5px] border-whiteDark pb-4">
      <div className="flex items-center gap-2">
        <Image
          src={data.image}
          alt={data.influencerName}
          width={60}
          preview={false}
        />
        <div className="pb-0 flex flex-col gap-2">
          <p className="text-primary font-bold text-xl leading-6">
            {data.influencerName}
          </p>
          <div className="flex items-center gap-2">
           
            <p className="text-grayish font-medium text-base">{data.niche}</p> 
           
            <div className="h-[4px] w-[4px] rounded-full bg-whiteDarker"></div>
            
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.2795 0.913757C6.35287 0.787863 6.45796 0.683406 6.58429 0.610806C6.71063 0.538206 6.85379 0.5 6.9995 0.5C7.14521 0.5 7.28838 0.538206 7.41471 0.610806C7.54105 0.683406 7.64614 0.787863 7.7195 0.913757L9.58284 4.11242L13.2015 4.89642C13.3438 4.92735 13.4756 4.99506 13.5836 5.09278C13.6916 5.1905 13.7721 5.31483 13.8171 5.45337C13.8621 5.59191 13.87 5.73983 13.84 5.88237C13.81 6.02491 13.7432 6.1571 13.6462 6.26576L11.1795 9.02642L11.5528 12.7098C11.5676 12.8548 11.544 13.0012 11.4845 13.1342C11.4249 13.2673 11.3315 13.3824 11.2136 13.4681C11.0956 13.5538 10.9573 13.6071 10.8123 13.6226C10.6674 13.6381 10.5209 13.6152 10.3875 13.5564L6.9995 12.0631L3.6115 13.5564C3.47811 13.6152 3.33163 13.6381 3.18667 13.6226C3.04171 13.6071 2.90336 13.5538 2.78542 13.4681C2.66748 13.3824 2.57408 13.2673 2.51455 13.1342C2.45502 13.0012 2.43144 12.8548 2.44617 12.7098L2.8195 9.02642L0.352835 6.26642C0.255654 6.15777 0.188672 6.02553 0.158578 5.8829C0.128483 5.74027 0.136329 5.59224 0.181331 5.45359C0.226333 5.31494 0.306918 5.19052 0.415039 5.09276C0.523161 4.99499 0.655037 4.92729 0.797502 4.89642L4.41617 4.11242L6.2795 0.913757Z"
                fill="#FFD700"
              />
            </svg>
            <div className="font-medium text-base">4.7</div>
          </div>
        </div>
      </div>

      <div>
        <h1 className="text-blueDarker font-bold text-xl">{data.price}</h1>
      </div>
    </div>
  );
}
