// src/components/Modal.tsx
"use client";
import { Button } from "@/components/Button";
import React, { ReactNode } from "react";
import ReactDOM from "react-dom";
import ModalWrapper from "./BaseModal";
import { ModalHeader } from "./ModalHeader";
import Image from "next/image";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandSuccessfulModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="bg-white text-primary p-4 rounded-lg">
        <ModalHeader onClose={onClose} />
        <div className="content max-w-[300px] md:w-[600px] mt-4">
          <div className="flex flex-col items-center text-center">
            <div className="relative w-[90px] h-[92px] rounded-lg overflow-hidden mb-4">
              <Image
                src="/images/successful.png"
                alt="Background Image"
                layout="fill"
                objectFit="cover"
                quality={100}
              />
            </div>

            <div className="font-bold text-xl mb-1 text-blueDarker">
              Successful Campaign
            </div>

            <div className="w-full text-whiteDarker text-[16px] leading-6 break-words font-normal">
              By completing the campaign, you are confirming that all tasks have
              been fulfilled, and the campaign report has been reviewed. Please
              ensure everything is in order before proceeding. If you are ready,
              hit the button and let us wrap up this successful campaign
              together!
            </div>

            <div className="mt-4 w-full flex flex-col-reverse gap-2 items-center md:flex-row md:gap-2">
              <div className="hidden w-full md:block">
                <Button
                  label="Cancel"
                  type="white"
                  onClick={() => {
                    //TODO: implement this method
                  }}
                />
              </div>

              <div className="w-full md:hidden">
                <Button
                  label="Cancel"
                  type="white"
                  onClick={() => {
                    //TODO: implement this method
                  }}
                />
              </div>

              <div className="w-full">
                <Button
                  label="Complete Campaign"
                  type="fill"
                  onClick={() => {
                    //TODO: implement this method
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
};
