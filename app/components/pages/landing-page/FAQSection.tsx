import React from "react";

import FAQCard from "@/components/cards/FAQCard";
import { FAQs } from "@/data/appData";

export default function FAQSection() {
  return (
    <div className="mx-auto flex max-w-[814px] flex-col items-center">
      <h5 className="mb-10 text-center lg:text-3xl text-[24px] font-medium text-primary minDesktop:text-left">
        Frequently Asked Questions
      </h5>
      <div className="flex w-full flex-col gap-4">
        {FAQs.map((faq, index) => (
          <FAQCard key={index} faq={faq} />
        ))}
      </div>
    </div>
  );
}
