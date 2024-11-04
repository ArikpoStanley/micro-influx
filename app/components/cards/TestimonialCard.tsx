import React from "react";

import { starFill, starOutline } from "@/helpers/svgs";
import { TestimonialProps } from "@/types";

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: TestimonialProps;
}) {
  return (
    <li className="my-4 flex-shrink-0 rounded-[8px] border border-[#0D98FE] lg:border-[#B9B9B9] lg:px-[32px] px-[16px] lg:py-[40px] py-[16px] font-sf transition ease-out hover:-translate-y-[2px] hover:border-transparent hover:shadow-xl w-full minDesktop:w-[370px] minDesktop:p-8">
      <div className="flex items-center justify-between">
        <p className="font-bold lg:text-blueNormal text-[#053559]">{testimonial.name}</p>
        <div className="hidden minDesktop:flex">
          {Array(testimonial.rating)
            .fill(0)
            .map((_, index: number) => (
              <div key={index}>{starFill()}</div>
            ))}
          {Array(5 - testimonial.rating)
            .fill(0)
            .map((_, index: number) => (
              <div key={index}>{starOutline()}</div>
            ))}
        </div>
      </div>
      <p className="mt-1 text-whiteDarker">{testimonial.country}</p>
      <p className="mt-4 text-whiteDarker lg:text-[16px] text-[14px] flex-shrink-0">{testimonial.review}</p>
      <div className="mt-4 flex minDesktop:hidden">
        {Array(testimonial.rating)
          .fill(0)
          .map((_, index: number) => (
            <div key={index}>{starFill()}</div>
          ))}
        {Array(5 - testimonial.rating)
          .fill(0)
          .map((_, index: number) => (
            <div key={index}>{starOutline()}</div>
          ))}
      </div>
    </li>
  );
}
