import  SignUpForm  from '@/components/influx-forms/SignUpForm'
import React from "react";

function page() {
    return (
        <>
            <header className="mb-[50px]">
                <p className="text-[32px] mb-[10px] text-primary font-primary font-semibold">
                    Sign Up
                </p>
                <p className="max-w-[391px] font-normal text-primary ">
                    Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
                    rhoncus neque tortor euismod in sed.
                </p>
            </header>
            <SignUpForm company />
        </ >
    );
}

export default page;
