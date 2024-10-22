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

// src/components/Modal.tsx

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandCampaignModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="rounded-lg bg-white p-4 text-primary">
        <ModalHeader onClose={onClose} />
        <div className="content mt-4 max-w-[358px] md:max-w-[600px]">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4 h-[92px] w-[90px] overflow-hidden rounded-lg">
              <Image
                src="/images/warning.png"
                alt="Background Image"
                layout="fill"
                objectFit="cover"
                quality={100}
              />
            </div>

            <div className="mb-1 text-xl font-bold text-blueDarker">
              Complete Campaign Confirmation
            </div>

            <div className="w-full break-words text-base font-normal leading-6 text-whiteDarker">
              Are you sure you want to complete this campaign? Completing the
              campaign will bring it to an end. All ongoing activities and
              analytics associated with it will be finalized. Collaborators and
              influencers associated with this campaign will be notified, and
              analytics data for this campaign will no longer be accessible.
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
                  label="Cancel Campaign"
                  type="link"
                  onClick={() => {
                    //TODO: implement this method
                  }}
                />
              </div>

              <div className="w-full">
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
