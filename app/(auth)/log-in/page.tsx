import LogInForm from '@/components/influx-forms/LogInForm';
import React from "react";

function page() {
    return (
        <>
            <header className="mb-[50px]">
                <p className="text-[18px] minDesktop:text-[24px] mb-[10px] text-primary font-medium">
                    Log In
                </p>
                <p className="max-w-[500px] text-[14px] minDesktop:text-[20px] font-normal text-navyBlueNormal minDesktop:leading-8 leading-6 ">
                    Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
                    rhoncus neque tortor euismod in sed.
                </p>
            </header>
            <LogInForm />
        </>
    );
}

export default page;
