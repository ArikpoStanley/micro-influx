import React from "react";
import { starFill, starOutline } from "@/helpers/svgs";
import { TestimonialProps } from "@/types";

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: TestimonialProps;
}) {
  return (
    <li className="my-4 flex-shrink-1 rounded-[16px] border border-[#0D98FE] lg:border-[#B9B9B9] lg:px-8 px-4 lg:py-10 py-4 font-sf transition ease-out hover:-translate-y-1 hover:border-transparent hover:shadow-lg relative min-w-[280px] lg:min-w-[350px]">
      <div className="flex items-center justify-between">
        <p className="font-bold lg:text-blueNormal text-[#053559]">
          {testimonial.name}
        </p>
        <div className="hidden lg:flex">
          {Array(testimonial.rating)
            .fill(0)
            .map((_, index) => (
              <div key={index}>{starFill()}</div>
            ))}
          {Array(5 - testimonial.rating)
            .fill(0)
            .map((_, index) => (
              <div key={index}>{starOutline()}</div>
            ))}
        </div>
      </div>
      <p className="mt-1 text-gray-600">{testimonial.country}</p>
      <p className="mt-4 text-gray-600 lg:text-base text-sm flex-shrink-0">
        {testimonial.review}
      </p>
      <div className="mt-4 flex lg:hidden">
        {Array(testimonial.rating)
          .fill(0)
          .map((_, index) => (
            <div key={index}>{starFill()}</div>
          ))}
        {Array(5 - testimonial.rating)
          .fill(0)
          .map((_, index) => (
            <div key={index}>{starOutline()}</div>
          ))}
      </div>
    </li>
  );
}


