import Image from "next/image";

import { Button } from "@/components/buttons";

function page() {
  return (
    <>
      <header className="mb-[3.125rem] text-center">
        <div className="relative mx-auto mb-6 grid h-[5rem] w-[5rem] place-items-center md:mb-10 md:h-[6.375rem] md:w-[6.375rem]">
          <Image
            src="/images/verified.png"
            className="object-contain"
            alt="Verified icon"
            fill
          />
        </div>
        <p className="mb-[0.5rem] text-[1.5625rem] font-medium leading-[1.875rem] text-blueDarker">
          Email Verification Successful
        </p>
        <p className="text-[0.875rem] font-normal leading-[1.6rem] text-navyBlueNormal md:text-[1rem]">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
        <Button className="mt-10">Proceed to Dashboard</Button>
      </header>
    </>
  );
}

export default page;
