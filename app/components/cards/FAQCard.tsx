"use client";

import React, { useState } from "react";

import { downArrow, upArrow } from "@/helpers/svgs";
import { FAQProps } from "@/types";

export default function FAQCard({ faq }: { faq: FAQProps }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`transition-max-height overflow-hidden rounded-lg border px-6 py-8 duration-500 ease-in-out ${isOpen ? "max-h-[28rem] border-primary bg-[#E7F5FF]" : "max-h-[7rem]"}`}
    >
      <button
        className="mb-4 flex w-full text-left justify-between text-primary"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h6 className="minDesktop:text-xl font-medium">{faq.question}</h6>
        <div>{isOpen ? upArrow() : downArrow()}</div>
      </button>
      <p
        className={`font-light text-whiteDarker opacity-0 transition-opacity duration-500 ${isOpen ? "opacity-100" : ""}`}
      >
        {faq.answer}
      </p>
    </div>
  );
}
