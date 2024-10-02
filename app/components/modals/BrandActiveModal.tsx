"use client";

import Image from "next/image";
import React from "react";

import { Button } from "@/components/Button";

import ModalWrapper from "./BaseModal";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandActiveModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="rounded-lg bg-white p-4 text-primary">
        <div className="content mt-4 w-[300px] md:w-[420px]">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center">
              {/* Removed margin and used negative margin for closer spacing */}
              <div className="relative h-[92px] w-[90px] overflow-hidden rounded-lg">
                <Image
                  width={64}
                  height={64}
                  src="/images/active.png"
                  alt="Background Image"
                  objectFit="cover"
                  quality={100}
                />
              </div>
              {/* Apply a negative top margin */}
              <p className="mt-[-30px]">Hello [Brand Name]!</p>
            </div>

            <div className="mt-4 w-full break-words text-[16px] font-normal leading-6 text-whiteDarker">
              🎉 Exciting news! Your campaign is all set and ready for
              completion. 🚀 All conditions have been met, and you&apos;re just
              a step away from wrapping it up with{" "}
              <span className="text-black">[Influencer’s Name]</span>. Finalize
              all activities and ensure a successful conclusion to your
              campaign. If you have any questions or need assistance, contact
              our <span className="text-blueNormal"> customer support.</span>
            </div>

            <div className="mt-4 flex w-full flex-col-reverse items-center gap-2 md:flex-row md:gap-2">
              <div className="hidden w-full md:block">
                <Button
                  label="Keep Campaign Active"
                  type="white"
                  onClick={() => {
                    // TODO: implement this method
                  }}
                />
              </div>

              <div className="w-full md:hidden">
                <Button
                  label="Keep Campaign Active"
                  type="white"
                  onClick={() => {
                    // TODO: implement this method
                  }}
                />
              </div>

              <div className="w-full">
                <Button
                  label="Complete Campaign"
                  type="fill"
                  onClick={() => {
                    // TODO: implement this method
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
