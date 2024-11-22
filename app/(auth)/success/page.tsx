"use client";

import Image from "next/image";

import SuccessForm from "@/components/influx-forms/SuccessForm";

function SuccessPage() {
  return (
    <div className="py-0 lg:py-10 ipadPro:mb-24">
      <header className="mb-[3.125rem] text-center">
        <div className="relative mx-auto mb-5 h-[5.625rem] w-[5rem] ipadMiniAbove:h-[10.125rem] ipadMiniAbove:w-[9.25rem]">
          <Image
            src="/svgs/confetti.svg"
            alt="Confetti image"
            className="object-contain"
            fill
          />
        </div>
        <p className="mb-[0.5rem] text-[1.5625rem] font-medium text-blueDarker fold:text-base">
          Welcome <span className="font-bold"> Ngozika Uzoamaka Eke </span>
        </p>
        <p className="font-normal text-blueDarker">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <SuccessForm />
    </div>
  );
}

export default SuccessPage;
