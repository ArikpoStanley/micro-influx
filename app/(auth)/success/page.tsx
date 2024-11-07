"use client";

import Image from "next/image";

import SuccessForm from "@/components/influx-forms/SuccessForm";
import useResponsiveImageSize from "@/hooks/useResponsiveImageSize";
import { ImageSizes } from "@/types";

function SuccessPage() {
  const imageSizes: ImageSizes = {
    default: { width: 148, height: 162 },
    "640": { width: 80, height: 90 },
  };
  const { width, height } = useResponsiveImageSize(imageSizes);

  return (
    <div className="ipadPro:mb-24">
      <header className="mb-[3.125rem] text-center">
        <div className="mb-5 grid place-items-center">
          <Image
            src="/svgs/confetti.svg"
            alt="Confetti image"
            className="border-none"
            width={width}
            height={height}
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
