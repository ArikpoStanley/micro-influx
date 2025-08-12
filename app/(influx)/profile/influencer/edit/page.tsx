"use client";

import { useRouter } from "next/navigation";

import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import EditProfileFormInfluencer from "@/components/influx-forms/EditProfileFormInfluencer";
import { Heading } from "@/components/texts";
import { tailedBackArrow } from "@/helpers/svgs";

import EditProfileHeader from "../../components/EditProfileHeader";
import EditProfileSideInfo from "../../components/EditProfileSideInfo";

export default function ProfieEditPage() {
  const router = useRouter();

  return (
    <div className="-mx-6 -my-4 bg-white py-4 minDesktop:-my-0 minDesktop:mx-0 minDesktop:bg-transparent midDesktop:py-0">
      <header className="hidden justify-between pr-4 minDesktop:flex">
        <div className="flex gap-2">
          <button onClick={() => router.back()}>{tailedBackArrow()}</button>
          <h3 className="text-[31px] font-medium text-primary">Edit Profile</h3>
        </div>
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between px-6 minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <Heading>Edit Profile</Heading>
          <HeaderNotifBtns />
        </div>
      </header>

      <div className="grid-cols-5 gap-4 midDesktop:grid">
        <EditProfileSideInfo userType="influencer" />
        <div className="col-span-3 row-span-6 rounded-2xl bg-white pb-6">
          <EditProfileHeader />
          <div className="mt-16 px-6 minDesktop:mt-24">
            <EditProfileFormInfluencer />
          </div>
        </div>
      </div>
    </div>
  );
}
