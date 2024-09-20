"use client";

import Image from "next/image";
import React from "react";

import { Progress } from "antd";

import { linkIcon, progressBar } from "@/helpers/svgs";

export default function ProfileInfo() {
  return (
    <div className="rounded-2xl border border-blueDarker bg-white p-4 text-[13px]">
      <div className="flex items-center justify-between border-b pb-2">
        <h4 className="text-xl font-medium text-blueDarker">
          Profile Information
        </h4>
        <button className="text-[#0D98FE]">{linkIcon()}</button>
      </div>

      <div className="my-4 flex items-center gap-2">
        <Image
          src="/images/oliviaDp.png"
          width={56}
          height={56}
          className="rounded-lg"
          alt="Olivia Dp"
        />
        <div className="w-full">
          <h6 className="font-bold text-blueDarker">Olivia Jacobs Jacobs</h6>
          <div className="items-center">
            <Progress
              percent={15}
              status="active"
              strokeColor="#0D98FE"
              trailColor="#B4DFFF"
            />
          </div>
        </div>
      </div>

      <div className="text-sm font-normal text-navyBlueNormal">
        Complete your profile with details showcasing your skills and
        personality. Stand out and attract more opportunities.
      </div>
    </div>
  );
}
