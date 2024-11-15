"use client";

import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { CustomLink } from "@/components/texts";

const Page: React.FC = () => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [hasInput, setHasInput] = useState(false);

  useEffect(() => {
    if (!hasInput) {
      inputRefs.current[0]?.focus();
    }
  }, [hasInput]);

  const handleChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { value } = event.target;

    if (value.length > 0) {
      setHasInput(true);
      if (index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    } else {
      const isAnyFieldFilled = inputRefs.current.some(
        (input) => input && input.value.length > 0
      );
      setHasInput(isAnyFieldFilled);
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      event.key === "Backspace" &&
      index > 0 &&
      event.currentTarget.value.length === 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <>
      <header className="mb-[2.5rem]">
        <p className="mb-[0.625rem] text-lg font-medium leading-[1.35rem] text-blueDarker">
          Verify Email
        </p>
        <p className="max-w-[31.25rem] text-[0.875rem] font-normal leading-6 text-navyBlueNormal md:text-base minDesktop:text-[1.25rem] minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <form className="mb-[1rem] space-y-[1.875rem]">
        <div className="hidden items-center justify-center gap-2 lg:flex">
          {[...Array(6)].map((_, index) => (
            <React.Fragment key={index}>
              <input
                type="text"
                className="h-14 w-14 border-[0.2px] border-[#BFBFBF] bg-[#FFFFFF] text-center text-xs text-[#BFBFBF] outline-none focus:border-blue-500"
                maxLength={1}
                ref={(el: HTMLInputElement | null): void => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
              {index === 2 && (
                <span className="inline-block h-[0.125rem] w-4 bg-[#BFBFBF] align-middle text-lg"></span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-col gap-[2.5rem]">
          <div className="block lg:hidden">
            <InputField
              label="OTP*"
              placeholder="Enter OTP sent to you here"
              type="password"
              labelClass="text-[0.875rem] leading-[1.4rem]"
            />
          </div>

          <Button className="">Verify</Button>
        </div>
      </form>
      <div className="flex w-full items-center justify-center gap-1 text-center">
        <span className="text-[0.875rem] font-medium text-blueDarker">
          Yet to an email?{" "}
        </span>
        <CustomLink href={""} className="cursor-pointer text-[#0D99FE]">
          Resend Email
        </CustomLink>
      </div>
    </>
  );
};

export default Page;
