import Image from "next/image";
import React from "react";

import SuccessForm from "@/components/influx-forms/SuccessForm";

function page() {
  return (
    <>
      <header className="mb-[50px] text-center">
        <div className="grid place-items-center">
          <Image
            src="/svgs/confetti.svg"
            alt="Confetti image"
            className=""
            width={148}
            height={162}
          />
        </div>
        <p className="mb-[10px] text-[25px] font-medium text-blueDarker">
          Welcome <span className="font-bold"> Ngozika Uzoamaka Eke </span>
        </p>
        <p className="font-normal text-blueDarker">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <SuccessForm />
    </>
  );
}

export default page;
