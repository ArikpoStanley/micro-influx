"use client";

import { downloadIcon } from "@/helpers/svgs";

import { Button } from "../buttons";
import ModalWrapper from "./BaseModal";
import { ModalHeader } from "./ModalHeader";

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
      <div className="max-w-[370px] md:max-w-[505px] overflow-x-hidden">
        <div className="bg-blueDarker p-[35px]">
          <ModalHeader
            title="Transaction Receipt"
            titleClassName="ml-10 ipadMiniAbove:ml-16 text-center font-bold text-whiteLight ipadMiniAbove:text-[20px]"
            closeButtonClassName="text-whiteLight font-extralight text-[30px]"
            onClose={onClose}
          />
        </div>

        <div className="content mt-4 p-[16px] lg:text-[16px] text-[14px] ">
          <div className="flex flex-col gap-1">
            <div className="rounded-lg border-[1px] p-[16px]">
              <p className="text-[14px] font-normal text-whiteDarker">
                Transaction ID:{" "}
                <span className="ipadMiniAbove:text-[16px] font-medium text-blueDarker">
                  GhJkLmNpQrStUvWxYzAbCdEf
                </span>
              </p>
              <p className="text-[14px] font-normal text-whiteDarker">
                Payment Method:{" "}
                <span className="ipadMiniAbove:text-[16px] font-medium text-blueDarker">
                  {" "}
                  Escrow
                </span>
              </p>
              <p className="text-[14px] font-normal text-whiteDarker">
                Transaction Date:{" "}
                <span className="ipadMiniAbove:text-[16px] font-medium text-blueDarker">
                  {" "}
                  Feb 24th, 2023.
                </span>
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-lg border-[1px] p-[16px]">
              <div className="flex w-[208px] flex-col justify-center gap-1 py-[1px]">
                <p className="text-[14px] font-normal text-whiteDarker">
                  Brand&apos;s Name
                </p>
                <p className="text-[16px] font-medium text-blueDarker">
                  James Micheal
                </p>
              </div>
              <div className="flex w-[208px] flex-col justify-center gap-1 py-[1px]">
                <p className="text-[14px] font-normal text-whiteDarker">
                  Influencer&apos;s Name
                </p>
                <p className="text-[16px] font-medium text-blueDarker">
                  Olivia Jacobs
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-lg border-[1px] p-[16px]">
              <div className="flex flex-col justify-center gap-1">
                <p className="text-[14px] font-normal text-whiteDarker">
                  Campaign Title
                </p>
                <p className="text-[16px] font-bold text-blueDarker">
                  TechGuru Tech Review Series
                </p>
              </div>

              <div>
                <p className="text-[14px] font-normal text-whiteDarker">
                  Amount
                </p>
                <p className="text-[25px] font-bold text-blueDarker">
                  $2,500.00
                </p>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex w-[114px] flex-col justify-center gap-1">
                  <p className="text-[14px] font-normal text-whiteDarker">
                    Start Date
                  </p>
                  <p className="whitespace-nowrap text-[16px] font-medium text-blueDarker">
                    22nd Feb, 2023.
                  </p>
                </div>
                <div className="flex w-[114px] flex-col justify-center gap-1">
                  <p className="text-[14px] font-normal text-whiteDarker">
                    End Date
                  </p>
                  <p className="whitespace-nowrap text-[16px] font-medium text-blueDarker">
                    24th Feb, 2023.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-1">
                <h6 className="text-[16px] font-normal text-whiteDarker">
                  Campaign Description
                </h6>
                <p className="flex text-[14px] font-normal text-navyBlueNormal ">
                  Egestas ullamcorper aliquam odio et. Non et dignissim eget
                  congue arcu leo lectus risus integer. Id laoreet suspendisse
                  sit scelerisque venenatis sit odio. Et suspendisse praesent
                  ligula non vitae sed volutpat nascetur. Quis vitae maecenas
                  tortor consectetur velit. Interdum pellentesque pellentesque
                  in mauris condimentum.Egestas ullamcorper aliquam odio et. Non
                  et dignissim eget congue arcu leo lectus risus
                  {downloadIcon()}
                </p>
              </div>
            </div>

            <div className="m-auto mt-2 w-[100%] font-medium">
              <Button
                onClick={() => alert("You clicked me")}
                leftIcon={downloadIcon()}
              >
                Download Transaction Receipt
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
};
