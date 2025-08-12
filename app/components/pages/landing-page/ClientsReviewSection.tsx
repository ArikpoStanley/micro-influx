"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import TestimonialCard from "@/components/cards/TestimonialCard";
import { testimonials } from "@/data/dummyDatas";
import { backArrow } from "@/helpers/svgs";

export default function ClientsReviewSection() {
  const testimonialsRef = useRef<HTMLUListElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    const newIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    setCurrentIndex(newIndex);
    scrollToTestimonial(newIndex);
  };

  const scrollToTestimonial = (index: number) => {
    if (testimonialsRef.current) {
      const testimonialWidth = testimonialsRef.current.children[0].clientWidth;
      testimonialsRef.current.scrollTo({
        left: index * testimonialWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative">
      <Image
        src="/images/clientsReview.png"
        width={393}
        height={247}
        alt="Clients Review design"
        className="absolute -top-56 -ml-10 hidden minDesktop:block"
      />
      <div className="relative mx-auto lg:mt-16 mt-4 text-center">
        <h4 className="mb-4 lg:text-3xl text-[24px] font-medium text-primary minDesktop:text-4xl midDesktop:text-5xl">
          Clients Review
        </h4>
        <p className="lg:w-[28.65vw] w-full lg:relative lg:mx-auto text-[#595959] lg:text-[16px] text-[13.5px]">
          Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
          justo scelerisque donec venenatis volutpat.Venenatis mauris
        </p>
      </div>
      <div className="">
        <button
          onClick={handlePrevious}
          className="absolute top-[70%] hidden h-16 w-16 translate-y-[-50%] items-center justify-center rounded-full shadow-md minDesktop:flex"
        >
          {backArrow()}
        </button>
        <ul
          className="mt-10 flex items-stretch gap-6 overflow-x-auto p-4 scrollbar-none minDesktop:ml-24 minDesktop:mt-20"
          ref={testimonialsRef}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </ul>
      </div>
    </div>
  );
}
