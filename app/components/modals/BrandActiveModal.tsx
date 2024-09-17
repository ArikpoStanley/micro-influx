"use client";
import { Button } from "@/components/Button";
import React from "react";
import ModalWrapper from "./BaseModal";
import Image from "next/image";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandActiveModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="bg-white text-primary p-4 rounded-lg">
        <div className="content w-[300px] md:w-[420px] mt-4">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center flex-col">
              {/* Removed margin and used negative margin for closer spacing */}
              <div className="relative w-[90px] h-[92px] rounded-lg overflow-hidden">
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

            <div className="w-full text-whiteDarker text-[16px] leading-6 break-words font-normal mt-4">
              🎉 Exciting news! Your campaign is all set and ready for completion. 🚀 All conditions have been met, and you&apos;re just a step away from wrapping it up with <span className="text-black">[Influencer’s Name]</span>. Finalize all activities and ensure a successful conclusion to your campaign. If you have any questions or need assistance, contact our <span className="text-blueNormal"> customer support.</span>
            </div>

            <div className="mt-4 w-full flex flex-col-reverse gap-2 items-center md:flex-row md:gap-2">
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
