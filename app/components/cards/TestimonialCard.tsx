import React from "react";

import { starFill, starOutline } from "@/helpers/svgs";
import { TestimonialProps } from "@/types";

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: TestimonialProps;
}) {
  return (
    <li className="my-4 w-[300px] flex-shrink-0 rounded-2xl border p-6 font-sf transition ease-out hover:-translate-y-[2px] hover:border-transparent hover:shadow-xl fold:w-[322px] minDesktop:w-[370px] minDesktop:p-8">
      <div className="flex items-center justify-between">
        <p className="font-bold text-blueNormal">{testimonial.name}</p>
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
      <p className="mt-4 text-whiteDarker">{testimonial.review}</p>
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
