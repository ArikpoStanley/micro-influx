import Image from "next/image";

import EditBtn from "@/components/buttons/EditBtn";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import { Heading } from "@/components/texts";
import {
  announceIcon,
  dot,
  editIcon,
  locatonIcon,
  verifiedIcon,
} from "@/helpers/svgs";

type ProfileHeaderProps = {
  editOption?: boolean;
};

export default function ProfileHeader({
  editOption = true,
}: ProfileHeaderProps) {
  return (
    <div className="rounded-xl bg-white pb-6 shadow">
      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">My Profile</h3>
          <HeaderNotifBtns />
        </div>
      </header>

      <div className="relative my-1 h-[301px] p-0 minDesktop:-ml-0">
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

        <div className="items-end justify-between border-none px-6 minDesktop:flex">
          <div className="mt-16 font-medium minDesktop:mt-[85px]">
            <div className="flex items-center gap-2">
              <Heading className="text-xl md:text-[25px]">Michael John</Heading>
              <div>{verifiedIcon()}</div>
            </div>
            <div className="mt-1 flex items-center gap-4 text-sm font-medium text-whiteDarker minDesktop:text-base">
              <p>DevHeit</p>
              <div>{dot()}</div>
              <p>Software Engineer</p>
            </div>
          </div>
          <div className="items-center gap-10 text-sm font-medium text-blueDarker minDesktop:flex minDesktop:text-base">
            <div className="my-2 flex gap-2 minDesktop:my-0">
              <div>{announceIcon()}</div>
              <p>63 Successful campaigns</p>
            </div>
            <div className="mt-2 flex gap-2 minDesktop:my-0">
              <div>{locatonIcon()}</div>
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
            className="relative h-[100px] w-[100px] rounded-full minDesktop:h-[160px] minDesktop:w-[160px]"
          />
          <div className="absolute -right-0.5 bottom-5 h-[16px] w-[16px] rounded-full border-2 border-white lg:bg-[#29B0A4] bg-[#FF3366] minDesktop:right-2" />
        </div>
      </div>
    </div>
  );
}
