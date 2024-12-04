import Image from "next/image";

import { Button } from "@/components/buttons";
import { dot } from "@/helpers/svgs";
import { CampaignProps } from "@/types";

export default function TransactionsDetailHeader({
  campaign,
  isDropDown = false,
}: {
  campaign: CampaignProps;
  isDropDown?: boolean;
}) {
  return (
    <div className="border-b pb-6">
      <div className="flex items-center">
        <div className="relative h-[3rem] w-[3rem] md:h-[5rem] md:w-[5rem]">
          <Image src={campaign.image} alt={campaign.title} fill />
        </div>
        <div className={`flex flex-1 ${!isDropDown ? "justify-between" : ""}`}>
          <div className="flex flex-col md:gap-1">
            <p className="text-base font-bold leading-[1.875rem] text-blueDarker md:text-[1.5625rem]">
              Influencer Name
            </p>
            <div className="flex items-center text-sm font-medium leading-[1.4rem] md:text-base md:leading-[1.6rem]">
              <p className="font-sf">Niche / Category</p>
              <span className="mx-2 text-black">{dot()}</span>
              <p>Submitted 3 hours ago</p>
            </div>
          </div>
          {!isDropDown ? (
            <>
              {" "}
              {/* big screen */}
              <div className="hidden items-start gap-[0.625rem] xl:flex">
                <button className="w-max text-nowrap rounded-[0.5rem] border border-[#FF2121] bg-transparent px-[1.7813rem] py-3 text-base font-medium text-[#FF2121] hover:bg-transparent">
                  Reject Application
                </button>
                <button className="w-max text-nowrap rounded-[0.5rem] border !border-[#00306D] !bg-transparent px-[1.7813rem] py-3 text-base font-medium text-[#00306D] hover:!bg-transparent">
                  Approve Application
                </button>
              </div>
              {/* small screen */}
              <button className="flex items-center gap-2 border-none xl:hidden">
                <Image src="/svgs/delete.svg" alt="" width={24} height={24} />
              </button>
            </>
          ) : (
            <Button
              rightIcon={
                <Image
                  src="/svgs/share-icon.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              }
              className="w-max rounded-[4px] bg-white !px-[6px] !py-[4px] text-[0.75rem] font-medium leading-[1.05rem] text-navyBlueNormal hover:bg-white"
            >
              Share Campaign Link
            </Button>
          )}
        </div>
      </div>

      <div className="grid w-full grid-cols-[auto_auto_auto] pt-[0.875rem] md:grid-cols-[auto_auto_auto_auto]">
        <div className="flex w-max items-center justify-start">
          {" "}
          <Image src="/svgs/earned-icon.svg" alt="" width={24} height={24} />
          <p className="ml-[0.5625rem] flex items-center text-sm leading-[1.4rem]">
            <span className="hidden text-base font-bold leading-[1.4rem] md:inline-flex md:text-[20px]">
              $2,500 - $4,000{" "}
            </span>
            <span className="inline-flex text-base font-bold leading-[1.4rem] md:hidden md:text-[20px]">
              $2,500
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2 md:gap-[0.7188rem]">
          <Image
            src="/svgs/basil_timer-solid.svg"
            alt=""
            width={24}
            height={24}
          />
          <p className="text-[0.875rem] md:text-base">1-3 Weeks</p>
        </div>

        <div className="flex items-center gap-2 md:gap-[0.7188rem]">
          {" "}
          <Image src="/svgs/star-crown.svg" alt="" width={24} height={24} />
          <p className="text-[0.875rem] md:text-base">91% Job success</p>
        </div>
        <div className="hidden items-center gap-2 md:flex md:gap-[0.7188rem]">
          {" "}
          <Image src="/svgs/location-pin.svg" alt="" width={24} height={24} />
          <p className="text-[0.875rem] md:text-base">Lagos, Nigeria</p>
        </div>
      </div>

      <button className="mt-[1.125rem] block w-full text-nowrap rounded-[0.5rem] border border-[#00306D] bg-transparent px-[1.7813rem] py-3 text-base font-medium text-[#00306D] xl:mt-0 xl:hidden">
        Approve Application
      </button>
    </div>
  );
}
