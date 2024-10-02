import React from "react";

import Button from "@/components/buttons/Button";
import { newsLetterBottom, newsLetterTop } from "@/helpers/svgs";

export default function NewsletterSection() {
  return (
    <div className="relative flex flex-col items-center justify-center gap-10 overflow-hidden bg-primary px-8 py-10 text-white minDesktop:mx-auto minDesktop:h-[464px] minDesktop:max-w-[1024px] minDesktop:gap-20 minDesktop:rounded-[40px] minDesktop:px-56">
      <div className="absolute right-0 top-0 hidden minDesktop:block">
        {newsLetterTop("large")}
      </div>
      <div className="absolute right-0 top-0 minDesktop:hidden">
        {newsLetterTop("small")}
      </div>
      <div className="absolute bottom-0 left-0 hidden minDesktop:block">
        {newsLetterBottom("large")}
      </div>
      <div className="absolute bottom-0 left-0 minDesktop:hidden">
        {newsLetterBottom("small")}
      </div>

      <div className="text-center">
        <h3 className="mb-8 text-xl minDesktop:text-3xl">
          Join Our Newsletter
        </h3>
        <p className="text-sf text-sm font-thin midDesktop:text-xl">
          Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
          justo scelerisque donec venenatis volutpat.Venenatis mauris
        </p>
      </div>

      <div className="hidden h-[60px] w-full rounded-full bg-white py-[2px] pr-[2px] minDesktop:flex">
        <input
          type="email"
          placeholder="Venenatis praesent lectus mauri"
          className="h-full w-full rounded-full pl-6 text-grayish focus:outline-none"
        />
        <Button
          variant="pink"
          className="flex w-[212px] justify-center rounded-full px-10 py-4 text-lg font-medium text-white"
        >
          Subscribe
        </Button>
      </div>

      {/* Mobile Input */}
      <div className="h-[60px] w-full rounded-full bg-white py-[2px] pr-[2px] minDesktop:hidden">
        <input
          type="email"
          placeholder="Venenatis praesent lectus mauri"
          className="h-full w-full rounded-full pl-6 text-grayish focus:outline-none"
        />
      </div>
      <div className="mx-auto -mt-4 w-fit minDesktop:hidden">
        <Button
          variant="pink"
          className="flex w-[212px] justify-center rounded-full px-10 py-4 text-lg font-medium text-white"
        >
          Subscribe
        </Button>
      </div>
    </div>
  );
}
