import Image from "next/image";

import { Button } from "@/components/buttons";
import EditBtn from "@/components/buttons/EditBtn";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import { Heading } from "@/components/texts";
import { dot, editIcon, verifiedIcon } from "@/helpers/svgs";

type ProfileHeaderProps = {
  editOption?: boolean;
  isInfluencer?: boolean;
};

export default function ProfileHeader({
  editOption = true,
  isInfluencer = false,
}: ProfileHeaderProps) {
  return (
    <div className="-mx-6 bg-white md:mx-0 md:rounded-xl md:pb-6 md:shadow">
      {/* Mobile Header */}
      <header className="px-6 pt-2 minDesktop:px-0 minDesktop:pt-0">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">My Profile</h3>
          <HeaderNotifBtns />
        </div>
      </header>

      <div
        className={`relative my-1 p-0 minDesktop:-ml-0 ${!isInfluencer ? "h-[300px]" : "h-[210px]"} minDesktop:h-[18.8125rem]`}
      >
        <div className='m-0 h-[40%] w-full bg-[url("/images/profile-page-bg.png")] bg-cover minDesktop:h-1/2 minDesktop:rounded-t-xl'></div>
        {editOption ? (
          <div className="absolute right-6 -mt-12 minDesktop:mt-6">
            <EditBtn
              options={{
                name: "Edit Profile",
                path: "/profile/edit",
                type: "primary",
                icon: editIcon(),
              }}
            />
          </div>
        ) : null}

        {!isInfluencer ? (
          <div className="hidden items-center justify-end gap-4 pr-6 pt-6 minDesktop:flex">
            <Button
              className="w-max"
              variant="white"
              leftIcon={
                <Image
                  src={"/svgs/favorite-icon.svg"}
                  alt=""
                  width={16}
                  height={16}
                />
              }
            >
              Add to Favorite
            </Button>
            <Button
              className="w-max"
              leftIcon={
                <Image
                  src={"/svgs/telegram-transparent.svg"}
                  alt=""
                  width={16}
                  height={16}
                />
              }
            >
              Send Campaign Invite
            </Button>
          </div>
        ) : null}

        <div
          className={`flex items-end justify-between border-none px-6 [&>div]:px-2 ${isInfluencer ? "items-end" : ""}`}
        >
          <div
            className={`font-medium ${isInfluencer ? "mt-16 pt-[3px] minDesktop:mt-[85px] minDesktop:pt-[15px]" : "mt-[1.4375rem]"}`}
          >
            <div
              className={`flex items-center gap-2 ${!isInfluencer ? "mt-[40px] minDesktop:mt-[0.1875rem]" : "mt-[10px] minDesktop:mt-[0.1875rem]"}`}
            >
              <Heading className="text-xl font-medium leading-[2rem] md:text-[1.5625rem] md:leading-[1.875rem]">
                Michael John
              </Heading>
              <div>{verifiedIcon()}</div>
            </div>
            <div className="flex items-center gap-4 text-nowrap text-sm font-medium text-whiteDarker md:mt-1 minDesktop:text-base">
              <p className="hidden sm:block">DevHeit</p>
              <div className="hidden sm:block">{dot()}</div>
              <p className="font-sf text-sm font-normal leading-[1.4rem] md:text-[1.5625rem] md:text-base md:font-medium md:leading-[1.6rem]">
                Software Engineer
              </p>
            </div>
          </div>
          <div className="ml-auto grid w-max min-w-max gap-4 font-medium text-blueDarker minDesktop:grid-cols-[auto_auto_auto] [&>div>p]:font-sans [&>div>p]:text-sm [&>div>p]:font-medium [&>div>p]:leading-[1.225rem] [&>div>p]:md:text-base [&>div>p]:md:leading-[1.6rem]">
            <div className="flex items-center gap-2">
              <div className="relative h-[16px] w-[16px] md:h-[24px] md:w-[24px]">
                <Image src="/svgs/earned-icon.svg" alt="" fill />
              </div>
              <p>
                <span className="!font-bold leading-[1.225rem] md:!text-[1.25rem] md:leading-[1.75rem]">
                  $628k+
                </span>{" "}
                earned
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative h-[16px] w-[16px] md:h-[24px] md:w-[24px]">
                <Image src="/svgs/star-crown.svg" alt="" fill />
              </div>
              <p>91% Job success</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative h-[16px] w-[16px] md:h-[24px] md:w-[24px]">
                <Image src="/svgs/location-pin.svg" alt="" fill />
              </div>
              <p>Abuja, Nigeria</p>
            </div>
          </div>
        </div>
        <div className="absolute left-6 top-[25%] rounded-full border-4 border-white minDesktop:top-1/4">
          <Image
            height={160}
            width={160}
            src="/images/olivia-dp.png"
            alt="Olivia Profile display"
            className="relative h-[6.25rem] w-[6.25rem] rounded-full minDesktop:h-[10rem] minDesktop:w-[10rem]"
          />
          <div className="absolute -right-0.5 bottom-5 h-[1rem] w-[1rem] rounded-full border-2 border-white bg-[#FF3366] lg:bg-[#29B0A4] minDesktop:right-2" />
        </div>

        {!isInfluencer ? (
          <div className="flex items-center justify-center gap-4 pt-6 md:justify-end md:pr-6 minDesktop:hidden">
            <Button
              className="w-min text-sm minDesktop:text-base"
              variant="white"
              leftIcon={
                <Image
                  src={"/svgs/favorite-icon.svg"}
                  alt=""
                  width={16}
                  height={16}
                />
              }
            >
              Add to Favorite
            </Button>
            <Button
              className="w-min text-sm minDesktop:text-base"
              leftIcon={
                <Image
                  src={"/svgs/telegram-transparent.svg"}
                  alt=""
                  width={16}
                  height={16}
                />
              }
            >
              Send Campaign Invite
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
