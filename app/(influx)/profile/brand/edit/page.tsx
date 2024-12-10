"use client";

import { useRouter } from "next/navigation";

import HamburgerTrigger from "@/components/HamburgerTrigger";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import EditProfileFormBrand from "@/components/influx-forms/EditProfileFormBrand";
import { tailedBackArrow } from "@/helpers/svgs";

import EditProfileHeader from "../../components/EditProfileHeader";
import EditProfileSideInfo from "../../components/EditProfileSideInfo";

export default function ProfieEditPage() {
  const router = useRouter();
  return (
    <>
      <header className="hidden justify-between minDesktop:flex">
        <div className="flex gap-2">
          <button onClick={() => router.back()}>{tailedBackArrow()}</button>
          <h3 className="text-[31px] font-medium text-primary">Edit Profile</h3>
        </div>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">Edit Profile</h3>
          {/* <HeaderNotifBtns /> */}
          <HamburgerTrigger />
        </div>
      </header>
      <div className="grid-cols-5 gap-4 midDesktop:grid">
        <EditProfileSideInfo userType="brand" />
        <div className="col-span-3 bg-white md:shadow">
          <EditProfileHeader />
          <div className="mt-16 minDesktop:mt-24 minDesktop:px-6">
            <EditProfileFormBrand />
          </div>
        </div>
      </div>
    </>
  );
}
