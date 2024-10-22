// src/components/Modal.tsx
"use client";

import { Button } from "@/components/Button";
import { starFill, starOutline } from "@/helpers/svgs";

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

export const ExperienceModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="rounded-lg bg-white p-4 text-primary">
        <ModalHeader
          title="How would you rate your experience?"
          titleClassName=" text-center text-[20px] w-[320px] m-auto "
          onClose={onClose}
        />
        <div className="content mt-4 md:max-w-[457px]">
          <div className="flex flex-col gap-1">
            <p className="text-center text-[16px] font-normal text-whiteDarker">
              Main asset project draft duplicate layer layout reesizing content.
              Project selection library rectangle style background.
            </p>

            <div className="mb-[30px] mt-[20px] flex justify-center">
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
              className="w-full resize-none rounded-lg border-[0.5px] border-whiteDark p-2 placeholder:text-xs placeholder:font-normal placeholder:leading-5"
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
