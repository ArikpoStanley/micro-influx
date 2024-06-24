import React from "react";
import Image from 'next/image'
import { Button } from "@/components/buttons";

function page() {
    return (
        <div>
            <header className="mb-[50px] text-center">
                <div className="grid place-items-center mb-6 md:mb-10">
                    <Image
                        src="/images/verified.png"
                        alt="Verified image"
                        className=""
                        width={102}
                        height={102}
                    />
                </div>
                <p className="text-[24px] mb-[10px] text-blueDarker font-medium">
                    Email Verification Successful                </p>
                <p className="font-normal text-blueDarker ">
                    Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
                    rhoncus neque tortor euismod in sed.
                </p>
            </header>
            <Button>Proceed to Dashboard</Button>
        </div>
    );
}

export default page;
