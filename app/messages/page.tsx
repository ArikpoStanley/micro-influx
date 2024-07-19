// src/pages/page.tsx
"use client";
import { Button } from "@/components/Button";

import { CampaignReportsModal } from "./CampaignReportsModal";

import React, { useState } from "react";

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <CampaignReportsModal isOpen={isModalOpen} onClose={closeModal}>
        <div className="flex flex-col gap-1">
          <div className="font-normal text-xs text-[#595959] leading-5 mb-4">
            Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
            justo scelerisque donec venenatis.
          </div>

          <label
            htmlFor="report"
            className="block text-base font-medium text-primary mb-2"
          >
            Campaign Report
          </label>
          <textarea
            name="report"
            id="report"
            cols={30}
            rows={5}
            className="w-full p-2 border-[0.5px] border-whiteDark rounded-lg resize-none placeholder:text-xs placeholder:font-normal placeholder:leading-5"
            placeholder="Enter your Campaign Report here"
          ></textarea>

          <div>
            <div className="flex font-medium text-base text-blueDarker leading-6 tracking-tighter mb-2">
              Add Attachements
            </div>
            <div className="flex justify-center w-[132px] h-[132px] items-center border-2 rounded-lg border-blueDarker text-3xl text-blueDarker cursor-pointer">
              +
            </div>
            <div className="mt-4">
              <Button
                label="Submit Report"
                type="fill"
                onClick={() => console.log("Button clicked!")}
              />
            </div>
          </div>
        </div>
      </CampaignReportsModal>

      <Button label="submit report" onClick={openModal} />
    </div>
  );
};

export default Page;
