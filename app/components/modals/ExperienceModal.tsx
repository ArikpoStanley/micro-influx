// src/components/Modal.tsx
"use client";
import { Button } from "@/components/Button";
import React, { ReactNode } from "react";
import ReactDOM from "react-dom";
import ModalWrapper from "./BaseModal";
import { ModalHeader } from "./ModalHeader";
import { starFill, starOutline } from "@/helpers/svgs";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExperienceModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="bg-white text-primary p-4 rounded-lg">
        <ModalHeader title="How would you rate your experience?" titleClassName=" text-center text-[20px] w-[320px] m-auto " onClose={onClose} />
        <div className="content md:max-w-[457px] mt-4">
          <div className="flex flex-col gap-1">
            
            
            <p className=" font-normal text-[16px] text-center text-whiteDarker">
              Main asset project draft duplicate layer layout reesizing content.
              Project selection library rectangle style background.
            </p>

              <div className="flex justify-center mb-[30px] mt-[20px]">
                {starFill()}
                {starFill()}
                {starFill()}
                {starFill()}
                {starOutline()}
              </div>

              <textarea
                name="report"
                id="report"
                cols={30}
                rows={5}
                className="w-full p-2 border-[0.5px] border-whiteDark rounded-lg resize-none placeholder:text-xs placeholder:font-normal placeholder:leading-5"
                placeholder="Enter your Comment here"
              />


            <div className="m-auto mt-6 w-[302px] font-medium">
              <Button
                label="Submit Report"
                type="fill"
                onClick={() => {
                  //TODO: implement this method
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
};
