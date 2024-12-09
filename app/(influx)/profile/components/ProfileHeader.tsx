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
    <div className="-mx-6 bg-white pb-5 md:mx-0 md:rounded-xl md:pb-6 md:shadow">
      {/* Mobile Header */}
      <header className="px-6 pt-2 minDesktop:px-0 minDesktop:pt-0">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">My Profile</h3>
          <HeaderNotifBtns />
        </div>
      </header>

      <div
        className={`relative my-1 p-0 minDesktop:-ml-0 ${!isInfluencer ? "h-[18.75rem] minDesktop:h-[25rem] midDesktop:h-[20.75rem]" : "h-[13.125rem]"} minDesktop:h-[18.8125rem]`}
      >
        <div className='m-0 h-[40%] w-full bg-[url("/images/profile-page-bg.png")] bg-cover minDesktop:h-1/2 minDesktop:rounded-t-xl'></div>
        {editOption ? (
          <div className="absolute right-6 -mt-12 midDesktop:mt-6">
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
          <div className="hidden items-center justify-end gap-4 pr-6 pt-6 midDesktop:flex">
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
            className={`font-medium ${isInfluencer ? "mt-16 pt-[3px] minDesktop:mt-[5.3125rem] minDesktop:pt-[0.9375rem]" : "mt-[1.4375rem]"}`}
          >
            <div
              className={`flex items-center gap-2 ${!isInfluencer ? "mt-[2.5rem] midDesktop:mt-[0.87rem]" : "mt-[0.625rem] minDesktop:mt-[0.1875rem]"}`}
            >
              <Heading className="text-xl font-medium leading-[2rem] md:text-[1.5625rem] md:leading-[1.875rem]">
                Michael John
              </Heading>
              <div>{verifiedIcon()}</div>
            </div>
            <div className="flex items-center gap-4 text-nowrap text-sm font-medium text-whiteDarker md:mt-1 minDesktop:text-base">
              {!isInfluencer ? (
                <>
                  <p className="hidden sm:block">DevHeit</p>
                  <div className="hidden sm:block">{dot()}</div>
                </>
              ) : null}
              <p className="font-sf text-sm font-normal leading-[1.4rem] md:text-[1.5625rem] md:text-base md:font-medium md:leading-[1.6rem]">
                Software Engineer
              </p>
            </div>
          </div>
          <div className="ml-auto grid w-max min-w-max gap-[0.8544rem] font-medium text-blueDarker midDesktop:grid-cols-[auto_auto_auto] midDesktop:gap-6 maxDesktop:gap-10 [&>div>p]:font-sans [&>div>p]:text-sm [&>div>p]:font-medium [&>div>p]:leading-[1.225rem] [&>div>p]:md:text-base [&>div>p]:md:leading-[1.6rem]">
            <div className="flex items-center gap-2">
              <div className="relative h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]">
                <Image src="/svgs/earned-icon.svg" alt="" fill />
              </div>
              <p>
                <span className="text-sm !font-bold leading-[1.225rem] md:!text-[1.25rem] md:leading-[1.75rem]">
                  $628k+
                </span>{" "}
                earned
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]">
                <Image src="/svgs/star-crown.svg" alt="" fill />
              </div>
              <p>91% Job success</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]">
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
          <div className="flex items-center justify-center gap-4 pt-6 md:pr-6 midDesktop:hidden">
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
