// src/components/Modal.tsx
"use client";

import { Button } from "@/components/Button";

import ModalWrapper from "./BaseModal";
import { ModalHeader } from "./ModalHeader";

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

// src/components/Modal.tsx

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TransactionReceipt: React.FC<ModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <ModalWrapper onClose={onClose} isOpen={isOpen}>
      <div className="w-[505px]">
        <div className="bg-blueDarker p-[35px]">
          <ModalHeader
            title="Transaction Receipt"
            titleClassName="m-auto text-center font-bold text-whiteLight text-[20px] w-[320px]"
            closeButtonClassName="text-whiteLight"
            onClose={onClose}
          />
        </div>

        <div className="content mt-4 p-[16px] md:max-w-[505px]">
          <div className="flex flex-col gap-1">
            <div className="rounded-lg border-[1px] p-[16px]">
              <p className="text-[14px] font-normal text-whiteDarker">Transaction ID:</p>
              <p className="text-[14px] font-normal text-whiteDarker" >Payment Method:</p>
              <p className="text-[14px] font-normal text-whiteDarker">Transaction Date:</p>
            </div>

            <div className="flex items-center gap-4 rounded-lg border-[1px] p-[16px]">
              <div className="w-[208px] py-[1px] flex flex-col justify-center gap-1">
                <p className="text-[14px] font-normal text-whiteDarker">Brand&apos;s Name</p>
                <p className="text-[16px] font-medium text-blueDarker">James Micheal</p>
              </div>
              <div className="w-[208px] py-[1px]">
                <p className="text-[14px] font-normal text-whiteDarker">Influencer&apos;s Name</p>
                <p className="text-[16px] font-medium text-blueDarker">Olivia Jacobs</p>
              </div>
            </div>

            <div className="border-[1px] flex flex-col gap-4 rounded-lg p-[16px]">
              <div className="border-[1px]">
                <p>Campaign Title</p>
                <p>TechGuru Tech Review Series</p>
              </div>

              <div className="border-[1px]">
                <p>Amount</p>
                <p>$2,500</p>
              </div>

              <div className="flex items-center gap-4 border-[1px]">
                <div className="w-[114px] border-[1px]">
                  <p>Start Date</p>
                  <p>22nd Feb, 2023</p>
                </div>
                <div className="w-[114px] border-[1px]">
                  <p>End Date</p>
                  <p>24th Feb, 2023</p>
                </div>
              </div>

              <div className="border-[1px]">
                <h4>Campaign Description</h4>
                <p className="text-[14px]">
                  Egestas ullamcorper aliquam odio et. Non et dignissim eget
                  congue arcu leo lectus risus integer. Id laoreet suspendisse
                  sit scelerisque venenatis sit odio. Et suspendisse praesent
                  ligula non vitae sed volutpat nascetur. Quis vitae maecenas
                  tortor consectetur velit. Interdum pellentesque pellentesque
                  in mauris condimentum.Egestas ullamcorper aliquam odio et. Non
                  et dignissim eget congue arcu leo lectus risus
                </p>
              </div>
            </div>

            <div className="m-auto mt-2 w-[100%] font-medium">
              <Button
                label="Download Transaction Receipt"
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
