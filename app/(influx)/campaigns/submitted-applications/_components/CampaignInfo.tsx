import Image from "next/image";

import { Button } from "@/components/buttons";

export default function CampaignInfo() {
  return (
    <div className="rounded-2xl bg-[url('/images/financialOverviewBG.png')] bg-cover p-4 text-white minDesktop:p-6">
      <div className="flex flex-col gap-6 md:flex-row md:justify-between">
        <div className="flex w-full items-center justify-between pb-6 md:border-b-0 md:pb-0">
          <Button className="w-max border border-white bg-transparent !px-1 !py-1 text-center font-sf !text-[0.75rem] font-medium hover:bg-transparent">
            Ongoing Campaign
          </Button>
          <Button
            rightIcon={
              <div className="relative h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]">
                {" "}
                <Image src="/svgs/ion_chevron-down-outline.svg" alt="" fill />
              </div>
            }
            className="w-max bg-transparent !px-1 !py-1 text-center font-sf !text-[0.75rem] font-normal hover:bg-transparent"
          >
            Show More Details
          </Button>
        </div>
      </div>

      {/* big screen */}
      <div className="hidden w-full items-center gap-4 pt-[1.5rem] maxDesktop:flex">
        <div>
          <Image
            src="/images/submitted-img.svg"
            alt=""
            width={72}
            height={72}
          />
        </div>
        <div className="flex w-full flex-col">
          <div className="flex items-center gap-4">
            <div className="text-[1.5625rem] font-bold leading-[1.875rem]">
              TechGuru Tech Review Series
            </div>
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
          </div>
          <div className="grid w-full grid-cols-[auto_auto_auto_auto] pt-[0.875rem]">
            <div className="flex w-max items-center justify-start">
              {" "}
              <Image
                src="/svgs/earned-icon.svg"
                alt=""
                width={24}
                height={24}
              />
              <p className="ml-[0.5625rem] flex items-center text-sm leading-[1.4rem]">
                <span className="mr-2 text-[20px] font-bold leading-[1.4rem]">
                  $2,500 - $4,000{" "}
                </span>
                (+including product samples)
              </p>
            </div>
            <div className="flex items-center gap-[0.7188rem]">
              {" "}
              <Image
                src="/svgs/material-symbols_category-rounded.svg"
                alt=""
                width={24}
                height={24}
              />
              <p className="text-[11px] text-white sm:text-[13px] md:text-base">
                Product review
              </p>
            </div>
            <div className="flex items-center gap-[0.7188rem]">
              {" "}
              <Image src="/svgs/people.svg" alt="" width={24} height={24} />
              <p className="text-[11px] text-white sm:text-[13px] md:text-base">
                15 Influencers
              </p>
            </div>
            <div className="flex items-center justify-end gap-[0.7188rem]">
              <Image
                src="/svgs/basil_timer-solid.svg"
                alt=""
                width={24}
                height={24}
              />
              <p className="text-[11px] text-white sm:text-[13px] md:text-base">
                1-3 Weeks
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* small screen */}
      <div className="flex w-full flex-col gap-4 md:pt-[1.125rem] maxDesktop:hidden">
        <div className="flex items-center">
          <Image
            src="/images/submitted-img2.svg"
            alt=""
            width={72}
            height={72}
          />
          <div className="flex w-full flex-col">
            <div className="flex gap-[0.6rem]">
              <div className="text-base font-medium leading-[1.6rem]">
                TechGuru Tech Review Series
              </div>
              <button>
                <Image
                  src="/svgs/mdi_share.svg"
                  className="text-white"
                  alt=""
                  width={16}
                  height={16}
                />
              </button>
            </div>

            <div className="flex items-center justify-start">
              {" "}
              <Image
                src="/svgs/earned-icon.svg"
                alt=""
                width={24}
                height={24}
              />
              <p className="ml-[0.375rem] flex items-center text-[clamp(0.625rem,0.5rem+0.7vw,0.75rem)] leading-[clamp(1.2rem,1rem+0.5vw,1.4rem)]">
                <span className="mr-2 text-nowrap text-[clamp(0.75rem,0.625rem+0.5vw,0.875rem)] font-bold leading-[clamp(1.2rem,1rem+0.5vw,1.4rem)]">
                  $2,500 - $4,000{" "}
                </span>
                (+including product samples).
              </p>
            </div>
          </div>
        </div>

        <div className="grid w-full grid-cols-3">
          <div className="flex items-center gap-[0.2706rem]">
            {" "}
            <Image
              src="/svgs/material-symbols_category-rounded.svg"
              alt=""
              width={24}
              height={24}
            />
            <p className="text-[11px] text-white sm:text-[13px] md:text-base">
              Product review
            </p>
          </div>
          <div className="flex items-center justify-center gap-[0.2706rem]">
            {" "}
            <Image src="/svgs/people.svg" alt="" width={24} height={24} />
            <p className="text-[11px] text-white sm:text-[13px] md:text-base">
              15 Influencers
            </p>
          </div>
          <div className="flex items-center justify-end gap-[0.2706rem]">
            <Image
              src="/svgs/basil_timer-solid.svg"
              alt=""
              width={24}
              height={24}
            />
            <p className="text-[11px] text-white sm:text-[13px] md:text-base">
              1-3 Weeks
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center pt-4 maxDesktop:hidden maxDesktop:pt-0">
        <Button className="bg-white text-base font-medium leading-[1.05rem] text-navyBlueNormal hover:bg-white">
          Pause Applications
        </Button>
      </div>
    </div>
  );
}
