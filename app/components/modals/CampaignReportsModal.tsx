// src/components/Modal.tsx
"use client";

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

export const CampaignReportsModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="rounded-lg bg-white p-4 text-primary">
        <ModalHeader title="Report" onClose={onClose} />
        <div className="content mt-4">
          <div className="flex flex-col gap-1">
            <div className="mb-4 text-xs font-normal leading-5 text-[#595959]">
              Venenatis praesent lectus mauris turpis consequat. Venenatis
              mauris justo scelerisque donec venenatis.
            </div>

            <label
              htmlFor="report"
              className="mb-2 block text-base font-medium text-primary"
            >
              Campaign Report
            </label>
            <textarea
              name="report"
              id="report"
              cols={30}
              rows={5}
              className="w-full resize-none rounded-lg border-[0.5px] border-whiteDark p-2 placeholder:text-xs placeholder:font-normal placeholder:leading-5"
              placeholder="Enter your Campaign Report here"
            ></textarea>

            <div>
              <div className="mb-2 mt-2 flex font-medium leading-6 tracking-tighter text-blueDarker md:text-[16px]">
                <div className="hidden sm:block">Add Attachements</div>

                <div className="sm:hidden">Add Attachement(s)</div>
              </div>
              <div className="flex h-[80px] w-[80px] cursor-pointer items-center justify-center rounded-lg border-2 border-blueDarker text-3xl text-blueDarker md:h-[132px] md:w-[132px]">
                +
              </div>
              <div className="mt-6">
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
      </div>
    </ModalWrapper>
  );
};
