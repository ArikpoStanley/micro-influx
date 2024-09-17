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

export const BrandSuccessModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="bg-white text-primary p-4 rounded-lg">
        <ModalHeader title="Report" onClose={onClose} />
        <div className="content max-w-[326]   md:max-w-[600px] mt-4">
        <div className="flex flex-col items-center text-center p-4">
          <div className="relative w-[90px] h-[92px] rounded-lg overflow-hidden mb-4">
            <Image
              src="/images/verified.png"
              alt="Background Image"
              layout="fill"
              objectFit="cover"
              quality={100}
            />
          </div>

          <div className="font-bold text-xl mb-1 text-blueDarker">
            Campaign Successfully Completed
          </div>

          <div className="w-full text-whiteDarker leading-6 break-words font-normal text-base mb-4">
            Are you sure you want to complete this campaign? Completing the
            campaign will bring it to an end. All ongoing activities and
            analytics associated with it will be finalized. Collaborators and
            influencers associated with this campaign will be notified, and
            analytics data for this campaign will no longer be accessible.
          </div>

          <div className="mt-4 w-full flex flex-col-reverse gap-2 items-center md:w-72 md:flex-row md:gap-2">
            <div className="hidden w-full md:block">
              <Button
                label="Approve"
                type="fill"
                onClick={() => {
                  //TODO: implement this method
                }}
              />
            </div>

            <div className="w-full md:hidden">
              <Button
                label="Approve"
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
