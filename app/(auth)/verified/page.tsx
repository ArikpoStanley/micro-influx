import Image from "next/image";
import React from "react";

import { Button } from "@/components/buttons";

function page() {
  return (
    <>
      <header className="mb-[50px] text-center">
        <div className="mb-6 grid place-items-center md:mb-10">
          <Image
            src="/images/verified.png"
            alt="Verified image"
            className=""
            width={102}
            height={102}
          />
        </div>
        <p className="mb-[8px] text-[25px] font-medium text-blueDarker">
          Email Verification Successful{" "}
        </p>
        <p className="text-[14px] font-normal text-blueDarker md:text-[16px]">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
        <Button className="mt-10 text-whiteLight">Proceed to Dashboard</Button>
      </header>
    </>
  );
}

export default page;
