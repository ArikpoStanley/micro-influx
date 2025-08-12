import { instagramIcon } from "@/helpers/svgs";

export default function RateCard() {
  return (
    <div className="flex w-full flex-col gap-4 rounded-lg border-[0.5px] border-blueDarker p-4 xl:max-w-sm">
      <div className="flex items-center gap-2">
        <div className="flex h-full items-center justify-center">
          <div className="h-4 w-4">{instagramIcon()}</div>
        </div>

        <h1 className="text-[0.875rem] font-bold text-blueDarker">
          Instagram Rates
        </h1>
      </div>
      <div className="flex flex-col gap-2 [&>div>p:first-child]:text-[0.875rem] [&>div>p:first-child]:font-normal [&>div>p:first-child]:text-navyBlueNormal [&>div>p:last-child]:text-[0.875rem] [&>div>p:last-child]:font-medium [&>div>p:last-child]:text-blueDarker">
        {[
          { service: "Post Image", price: "$100" },
          { service: "Story", price: "$100" },
          { service: "Reel/Video", price: "$100" },
          { service: "Link in Bio", price: "$100" },
        ].map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <p>{item.service}</p>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
