// src/components/Modal.tsx
"use client";

import Image from "next/image";

import { Button } from "@/components/Button";

import ModalWrapper from "./BaseModal";
import { ModalHeader } from "./ModalHeader";

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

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
      <div className="rounded-lg bg-white p-4 text-primary">
        <ModalHeader onClose={onClose} />
        <div className="content mt-4 max-w-[300px] md:w-[600px]">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4 h-[92px] w-[90px] overflow-hidden rounded-lg">
              <Image
                src="/images/successful.png"
                alt="Background Image"
                layout="fill"
                objectFit="cover"
                quality={100}
              />
            </div>

            <div className="mb-1 text-xl font-bold text-blueDarker">
              Successful Campaign
            </div>

            <div className="w-full break-words text-[16px] font-normal leading-6 text-whiteDarker">
              By completing the campaign, you are confirming that all tasks have
              been fulfilled, and the campaign report has been reviewed. Please
              ensure everything is in order before proceeding. If you are ready,
              hit the button and let us wrap up this successful campaign
              together!
            </div>

            <div className="mt-4 flex w-full flex-col-reverse items-center gap-2 md:flex-row md:gap-2">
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
