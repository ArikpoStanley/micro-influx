"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/Button";

import { CampaignReportsModal } from "./CampaignReportsModal";
import { CampaignReportsPreview } from "./CampaignReportsPreview";
import { BrandReportsModal } from "./BrandReportsModal";
import { BrandCampaignModal } from "./BrandCampaignModal";
import { BrandSuccessModal } from "./BrandSuccessModal";

const Page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isBrandModalOpen, setBrandModalOpen] = useState(false);
  const [isCampaignModalOpen, setCampaignModalOpen] = useState(false);
  const [isSuccessModalOpen, setSuccessModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const openPreview = () => {
    setIsPreviewOpen(true);
  };

  const closePreview = () => {
    setIsPreviewOpen(false);
  };

  const openBrandModal = () => {
    setBrandModalOpen(true);
  };

  const closeBrandModal = () => {
    setBrandModalOpen(false);
  };

  const openCampaignModal = () => {
    setCampaignModalOpen(true);
  };

  const closeCampaignModal = () => {
    setBrandModalOpen(false);
  };

  const openSuccessModal = () => {
    setSuccessModalOpen(true);
  };

  const closeSuccessModal = () => {
    setSuccessModalOpen(false);
  };

  return (
    <>
      <CampaignReportsModal isOpen={isModalOpen} onClose={closeModal}>
        <div className="flex flex-col gap-1">
          <div className="font-normal text-xs text-[#595959] leading-5 mb-4">
            Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
            justo scelerisque donec venenatis.
          </div>

          <label
            htmlFor="report"
            className="block text-base font-medium text-primary mb-2"
          >
            Campaign Report
          </label>
          <textarea
            name="report"
            id="report"
            cols={30}
            rows={5}
            className="w-full p-2 border-[0.5px] border-whiteDark rounded-lg resize-none placeholder:text-xs placeholder:font-normal placeholder:leading-5"
            placeholder="Enter your Campaign Report here"
          ></textarea>

          <div>
            <div className="flex font-medium text-base text-blueDarker leading-6 tracking-tighter mb-2">
              <div className="hidden sm:block">Add Attachements</div>

              <div className="sm:hidden">Add Attachement(s)</div>
            </div>
            <div className="flex justify-center w-[132px] h-[132px] items-center border-2 rounded-lg border-blueDarker text-3xl text-blueDarker cursor-pointer">
              +
            </div>
            <div className="mt-4">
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
      </CampaignReportsModal>

      <Button label="submit report" onClick={openModal} />

      <CampaignReportsPreview isOpen={isPreviewOpen} onClose={closeBrandModal}>
        <div className="flex flex-col gap-1">
          <div className='col-span-2 py-4 px-6 bg-[url("/images/financialOverviewBG.png")] bg-cover rounded-lg gap-4'>
            <div className="w-full -mx-4 -my-3">
              <div className="flex gap-2">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/oak.png"
                    alt="Background Image"
                    layout="fill"
                    objectFit="cover"
                    quality={100}
                  />
                </div>

                <div className="flex flex-col w-full">
                  <h1 className=" text-greyLight font-medium text-base leading-8">
                    TechGuru Tech Review Series
                  </h1>

                  <div className="flex gap-1 items-center">
                    <svg
                      width="22"
                      height="16"
                      viewBox="0 0 22 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2 16C1.45 16 0.979002 15.804 0.587002 15.412C0.195002 15.02 -0.000664969 14.5493 1.69779e-06 14V3H2V14H19V16H2ZM6 12C5.45 12 4.979 11.804 4.587 11.412C4.195 11.02 3.99934 10.5493 4 10V2C4 1.45 4.196 0.979002 4.588 0.587002C4.98 0.195002 5.45067 -0.000664969 6 1.69779e-06H20C20.55 1.69779e-06 21.021 0.196002 21.413 0.588002C21.805 0.980002 22.0007 1.45067 22 2V10C22 10.55 21.804 11.021 21.412 11.413C21.02 11.805 20.5493 12.0007 20 12H6ZM8 10C8 9.45 7.804 8.979 7.412 8.587C7.02 8.195 6.54934 7.99934 6 8V10H8ZM18 10H20V8C19.45 8 18.979 8.196 18.587 8.588C18.195 8.98 17.9993 9.45067 18 10ZM13 9C13.8333 9 14.5417 8.70834 15.125 8.125C15.7083 7.54167 16 6.83334 16 6C16 5.16667 15.7083 4.45834 15.125 3.875C14.5417 3.29167 13.8333 3 13 3C12.1667 3 11.4583 3.29167 10.875 3.875C10.2917 4.45834 10 5.16667 10 6C10 6.83334 10.2917 7.54167 10.875 8.125C11.4583 8.70834 12.1667 9 13 9ZM6 4C6.55 4 7.021 3.804 7.413 3.412C7.805 3.02 8.00067 2.54934 8 2H6V4ZM20 4V2H18C18 2.55 18.196 3.021 18.588 3.413C18.98 3.805 19.4507 4.00067 20 4Z"
                        fill="#0D98FE"
                      />
                    </svg>

                    <div className="flex items-center gap-1 whitespace-nowrap tracking-tighter text-greyLight ">
                      <h5 className="font-bold text-xs left-6">
                        $2,500 - $4,000
                      </h5>{" "}
                      <span className="font-bold text-xs left-6">
                        (+including product samples).
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-6 mt-2 pb-2">
                <div className="flex items-center gap-2 text-xs">
                  <svg
                    width="19"
                    height="20"
                    viewBox="0 0 19 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.425 7.47579L8.15 1.40079C8.25 1.23412 8.375 1.11312 8.525 1.03779C8.675 0.962457 8.83334 0.925123 9 0.92579C9.16667 0.92579 9.32501 0.963457 9.47501 1.03879C9.62501 1.11412 9.75001 1.23479 9.85001 1.40079L13.575 7.47579C13.675 7.64246 13.725 7.81746 13.725 8.00079C13.725 8.18412 13.6833 8.35079 13.6 8.50079C13.5167 8.65079 13.4 8.77179 13.25 8.86379C13.1 8.95579 12.925 9.00146 12.725 9.00079H5.275C5.075 9.00079 4.9 8.95479 4.75 8.86279C4.6 8.77079 4.48334 8.65012 4.4 8.50079C4.31667 8.35079 4.275 8.18412 4.275 8.00079C4.275 7.81746 4.325 7.64246 4.425 7.47579ZM14.5 20.0008C13.25 20.0008 12.1873 19.5631 11.312 18.6878C10.4367 17.8125 9.99934 16.7501 10 15.5008C10 14.2508 10.4377 13.1881 11.313 12.3128C12.1883 11.4375 13.2507 11.0001 14.5 11.0008C15.75 11.0008 16.8127 11.4385 17.688 12.3138C18.5633 13.1891 19.0007 14.2515 19 15.5008C19 16.7508 18.5623 17.8135 17.687 18.6888C16.8117 19.5641 15.7493 20.0015 14.5 20.0008ZM3.46021e-06 18.5008V12.5008C3.46021e-06 12.2175 0.0960036 11.9798 0.288004 11.7878C0.480004 11.5958 0.717337 11.5001 1 11.5008H7C7.28334 11.5008 7.521 11.5968 7.713 11.7888C7.905 11.9808 8.00067 12.2181 8 12.5008V18.5008C8 18.7841 7.904 19.0218 7.712 19.2138C7.52 19.4058 7.28267 19.5015 7 19.5008H1C0.71667 19.5008 0.479003 19.4048 0.287003 19.2128C0.0950034 19.0208 -0.000663207 18.7835 3.46021e-06 18.5008Z"
                      fill="#0D98FE"
                    />
                  </svg>
                  <h5 className=" text-greyLight">Product Review</h5>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <svg
                    width="22"
                    height="19"
                    viewBox="0 0 22 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10.9991 7.79961C11.9539 7.79961 12.8695 7.42033 13.5447 6.74519C14.2198 6.07006 14.5991 5.15439 14.5991 4.19961C14.5991 3.24483 14.2198 2.32916 13.5447 1.65403C12.8695 0.978894 11.9539 0.599609 10.9991 0.599609C10.0443 0.599609 9.12863 0.978894 8.4535 1.65403C7.77837 2.32916 7.39909 3.24483 7.39909 4.19961C7.39909 5.15439 7.77837 6.07006 8.4535 6.74519C9.12863 7.42033 10.0443 7.79961 10.9991 7.79961ZM6.19908 6.59961C6.19908 7.23613 5.94623 7.84658 5.49614 8.29667C5.04605 8.74675 4.4356 8.99961 3.79908 8.99961C3.16257 8.99961 2.55212 8.74675 2.10203 8.29667C1.65194 7.84658 1.39908 7.23613 1.39908 6.59961C1.39908 5.96309 1.65194 5.35264 2.10203 4.90255C2.55212 4.45247 3.16257 4.19961 3.79908 4.19961C4.4356 4.19961 5.04605 4.45247 5.49614 4.90255C5.94623 5.35264 6.19908 5.96309 6.19908 6.59961ZM0.787085 15.3908C0.582228 15.2744 0.428818 15.085 0.357485 14.8604C0.146051 14.1756 0.143834 13.4433 0.351117 12.7572C0.5584 12.0711 0.965747 11.4625 1.521 11.0094C2.07624 10.5562 2.75412 10.2791 3.46782 10.2135C4.18151 10.1479 4.89854 10.2968 5.52708 10.6412C4.23544 11.9105 3.427 13.5906 3.24108 15.392C3.21349 15.6584 3.22428 15.9224 3.27108 16.1768C2.39528 16.1011 1.54704 15.8327 0.787085 15.3908ZM18.7271 16.1756C19.6028 16.1002 20.451 15.8323 21.2111 15.3908C21.4155 15.2742 21.5684 15.0848 21.6395 14.8604C21.8513 14.1755 21.8537 13.443 21.6466 12.7567C21.4395 12.0704 21.0321 11.4616 20.4768 11.0082C19.9215 10.5549 19.2435 10.2776 18.5296 10.212C17.8157 10.1464 17.0985 10.2955 16.4699 10.64C17.7627 11.9093 18.572 13.5899 18.7583 15.392C18.785 15.6538 18.7745 15.918 18.7271 16.1768V16.1756ZM20.5991 6.59961C20.5991 7.23613 20.3462 7.84658 19.8961 8.29667C19.4461 8.74675 18.8356 8.99961 18.1991 8.99961C17.5626 8.99961 16.9521 8.74675 16.502 8.29667C16.0519 7.84658 15.7991 7.23613 15.7991 6.59961C15.7991 5.96309 16.0519 5.35264 16.502 4.90255C16.9521 4.45247 17.5626 4.19961 18.1991 4.19961C18.8356 4.19961 19.4461 4.45247 19.8961 4.90255C20.3462 5.35264 20.5991 5.96309 20.5991 6.59961ZM5.36388 16.4276C5.24554 16.3216 5.15379 16.1893 5.09604 16.0413C5.0383 15.8933 5.01618 15.7337 5.03148 15.5756C5.18412 14.099 5.87874 12.7314 6.98107 11.7371C8.08341 10.7428 9.51519 10.1925 10.9997 10.1925C12.4842 10.1925 13.916 10.7428 15.0183 11.7371C16.1206 12.7314 16.8153 14.099 16.9679 15.5756C16.9833 15.7338 16.9612 15.8933 16.9035 16.0413C16.8457 16.1893 16.7539 16.3217 16.6355 16.4276C15.0925 17.8279 13.0827 18.6024 10.9991 18.5996C8.91582 18.6022 6.90647 17.8278 5.36388 16.4276Z"
                      fill="#0D98FE"
                    />
                  </svg>
                  <h5 className=" text-greyLight">15 Influencers</h5>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clipRule="evenodd"
                      d="M9 0.0585938C6.74566 0.0585938 4.58365 0.954127 2.98959 2.54819C1.39553 4.14224 0.5 6.30425 0.5 8.55859C0.5 10.8129 1.39553 12.9749 2.98959 14.569C4.58365 16.1631 6.74566 17.0586 9 17.0586C11.2543 17.0586 13.4163 16.1631 15.0104 14.569C16.6045 12.9749 17.5 10.8129 17.5 8.55859C17.5 6.30425 16.6045 4.14224 15.0104 2.54819C13.4163 0.954127 11.2543 0.0585938 9 0.0585938ZM13.99 3.76959C14.063 3.67338 14.0988 3.55398 14.0906 3.43346C14.0824 3.31294 14.0309 3.19945 13.9456 3.11397C13.8602 3.0285 13.7468 2.97681 13.6263 2.96847C13.5058 2.96013 13.3863 2.99569 13.29 3.06859L10.115 5.53659L8.04 7.01959C7.87027 7.14053 7.72895 7.297 7.62586 7.47813C7.52277 7.65925 7.4604 7.86066 7.44309 8.06835C7.42578 8.27603 7.45395 8.48499 7.52563 8.68068C7.59731 8.87637 7.71078 9.05408 7.85814 9.20145C8.00551 9.34881 8.18322 9.46228 8.37891 9.53397C8.5746 9.60565 8.78356 9.63381 8.99124 9.6165C9.19893 9.59919 9.40034 9.53682 9.58147 9.43373C9.76259 9.33065 9.91906 9.18932 10.04 9.01959L11.522 6.94359L13.99 3.76959Z"
                      fill="#0D98FE"
                    />
                  </svg>

                  <h5 className=" text-greyLight">2 Weeks</h5>
                </div>
              </div>
            </div>
          </div>

          <label
            htmlFor="report"
            className="block text-base font-medium text-primary mb-1 mt-4"
          >
            Campaign Report
          </label>
          <div className="w-full h-[200px] break-words overflow-auto">
            Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
            justo scelerisque donec venenatis volutpat.Venenatis mauris justo
            scelerisque donec venenatis volutpat. Venenatis praesent lectus
            mauris turpis consequat. Venenatis mauris justo scelerisque donec
            venenatis volutpat.Venenatis mauris justo scelerisque donec
            venenatis volutpat. Venenatis praesent lectus mauris turpis
            consequat. Venenatis mauris justo scelerisque donec venenatis
            volutpat.Venenatis mauris justo scelerisque donec venenatis
            volutpat. . Venenatis mauris justo scelerisque donec venenatis
            volutpat.Venenatis mauris justo scelerisque donec venenatis
            volutpat.
          </div>

          <div>
            <div className="flex font-medium text-base text-blueDarker leading-6 tracking-tighter mb-2">
              <div className="hidden sm:block">Add Attachements</div>

              <div className="sm:hidden">Add Attachement(s)</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>
              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>

              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>

              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>
            </div>

            <div className="mt-4">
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
      </CampaignReportsPreview>

      <Button label="for preview" onClick={openPreview} />

      <BrandReportsModal isOpen={isBrandModalOpen} onClose={closePreview}>
        <div className="flex flex-col gap-1">
          <div className='col-span-2 py-4 px-6 bg-[url("/images/financialOverviewBG.png")] bg-cover rounded-lg gap-4'>
            <div className="w-full -mx-4 -my-3">
              <div className="flex gap-2">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/oak.png"
                    alt="Background Image"
                    layout="fill"
                    objectFit="cover"
                    quality={100}
                  />
                </div>

                <div className="flex flex-col w-full">
                  <h1 className=" text-greyLight font-medium text-base leading-8">
                    TechGuru Tech Review Series
                  </h1>

                  <div className="flex gap-1 items-center">
                    <svg
                      width="22"
                      height="16"
                      viewBox="0 0 22 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2 16C1.45 16 0.979002 15.804 0.587002 15.412C0.195002 15.02 -0.000664969 14.5493 1.69779e-06 14V3H2V14H19V16H2ZM6 12C5.45 12 4.979 11.804 4.587 11.412C4.195 11.02 3.99934 10.5493 4 10V2C4 1.45 4.196 0.979002 4.588 0.587002C4.98 0.195002 5.45067 -0.000664969 6 1.69779e-06H20C20.55 1.69779e-06 21.021 0.196002 21.413 0.588002C21.805 0.980002 22.0007 1.45067 22 2V10C22 10.55 21.804 11.021 21.412 11.413C21.02 11.805 20.5493 12.0007 20 12H6ZM8 10C8 9.45 7.804 8.979 7.412 8.587C7.02 8.195 6.54934 7.99934 6 8V10H8ZM18 10H20V8C19.45 8 18.979 8.196 18.587 8.588C18.195 8.98 17.9993 9.45067 18 10ZM13 9C13.8333 9 14.5417 8.70834 15.125 8.125C15.7083 7.54167 16 6.83334 16 6C16 5.16667 15.7083 4.45834 15.125 3.875C14.5417 3.29167 13.8333 3 13 3C12.1667 3 11.4583 3.29167 10.875 3.875C10.2917 4.45834 10 5.16667 10 6C10 6.83334 10.2917 7.54167 10.875 8.125C11.4583 8.70834 12.1667 9 13 9ZM6 4C6.55 4 7.021 3.804 7.413 3.412C7.805 3.02 8.00067 2.54934 8 2H6V4ZM20 4V2H18C18 2.55 18.196 3.021 18.588 3.413C18.98 3.805 19.4507 4.00067 20 4Z"
                        fill="#0D98FE"
                      />
                    </svg>

                    <div className="flex items-center gap-1 whitespace-nowrap tracking-tighter text-greyLight ">
                      <h5 className="font-bold text-xs left-6">
                        $2,500 - $4,000
                      </h5>{" "}
                      <span className="font-bold text-xs left-6">
                        (+including product samples).
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-6 mt-2 pb-2">
                <div className="flex items-center gap-2 text-xs">
                  <svg
                    width="19"
                    height="20"
                    viewBox="0 0 19 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.425 7.47579L8.15 1.40079C8.25 1.23412 8.375 1.11312 8.525 1.03779C8.675 0.962457 8.83334 0.925123 9 0.92579C9.16667 0.92579 9.32501 0.963457 9.47501 1.03879C9.62501 1.11412 9.75001 1.23479 9.85001 1.40079L13.575 7.47579C13.675 7.64246 13.725 7.81746 13.725 8.00079C13.725 8.18412 13.6833 8.35079 13.6 8.50079C13.5167 8.65079 13.4 8.77179 13.25 8.86379C13.1 8.95579 12.925 9.00146 12.725 9.00079H5.275C5.075 9.00079 4.9 8.95479 4.75 8.86279C4.6 8.77079 4.48334 8.65012 4.4 8.50079C4.31667 8.35079 4.275 8.18412 4.275 8.00079C4.275 7.81746 4.325 7.64246 4.425 7.47579ZM14.5 20.0008C13.25 20.0008 12.1873 19.5631 11.312 18.6878C10.4367 17.8125 9.99934 16.7501 10 15.5008C10 14.2508 10.4377 13.1881 11.313 12.3128C12.1883 11.4375 13.2507 11.0001 14.5 11.0008C15.75 11.0008 16.8127 11.4385 17.688 12.3138C18.5633 13.1891 19.0007 14.2515 19 15.5008C19 16.7508 18.5623 17.8135 17.687 18.6888C16.8117 19.5641 15.7493 20.0015 14.5 20.0008ZM3.46021e-06 18.5008V12.5008C3.46021e-06 12.2175 0.0960036 11.9798 0.288004 11.7878C0.480004 11.5958 0.717337 11.5001 1 11.5008H7C7.28334 11.5008 7.521 11.5968 7.713 11.7888C7.905 11.9808 8.00067 12.2181 8 12.5008V18.5008C8 18.7841 7.904 19.0218 7.712 19.2138C7.52 19.4058 7.28267 19.5015 7 19.5008H1C0.71667 19.5008 0.479003 19.4048 0.287003 19.2128C0.0950034 19.0208 -0.000663207 18.7835 3.46021e-06 18.5008Z"
                      fill="#0D98FE"
                    />
                  </svg>
                  <h5 className=" text-greyLight">Product Review</h5>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <svg
                    width="22"
                    height="19"
                    viewBox="0 0 22 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10.9991 7.79961C11.9539 7.79961 12.8695 7.42033 13.5447 6.74519C14.2198 6.07006 14.5991 5.15439 14.5991 4.19961C14.5991 3.24483 14.2198 2.32916 13.5447 1.65403C12.8695 0.978894 11.9539 0.599609 10.9991 0.599609C10.0443 0.599609 9.12863 0.978894 8.4535 1.65403C7.77837 2.32916 7.39909 3.24483 7.39909 4.19961C7.39909 5.15439 7.77837 6.07006 8.4535 6.74519C9.12863 7.42033 10.0443 7.79961 10.9991 7.79961ZM6.19908 6.59961C6.19908 7.23613 5.94623 7.84658 5.49614 8.29667C5.04605 8.74675 4.4356 8.99961 3.79908 8.99961C3.16257 8.99961 2.55212 8.74675 2.10203 8.29667C1.65194 7.84658 1.39908 7.23613 1.39908 6.59961C1.39908 5.96309 1.65194 5.35264 2.10203 4.90255C2.55212 4.45247 3.16257 4.19961 3.79908 4.19961C4.4356 4.19961 5.04605 4.45247 5.49614 4.90255C5.94623 5.35264 6.19908 5.96309 6.19908 6.59961ZM0.787085 15.3908C0.582228 15.2744 0.428818 15.085 0.357485 14.8604C0.146051 14.1756 0.143834 13.4433 0.351117 12.7572C0.5584 12.0711 0.965747 11.4625 1.521 11.0094C2.07624 10.5562 2.75412 10.2791 3.46782 10.2135C4.18151 10.1479 4.89854 10.2968 5.52708 10.6412C4.23544 11.9105 3.427 13.5906 3.24108 15.392C3.21349 15.6584 3.22428 15.9224 3.27108 16.1768C2.39528 16.1011 1.54704 15.8327 0.787085 15.3908ZM18.7271 16.1756C19.6028 16.1002 20.451 15.8323 21.2111 15.3908C21.4155 15.2742 21.5684 15.0848 21.6395 14.8604C21.8513 14.1755 21.8537 13.443 21.6466 12.7567C21.4395 12.0704 21.0321 11.4616 20.4768 11.0082C19.9215 10.5549 19.2435 10.2776 18.5296 10.212C17.8157 10.1464 17.0985 10.2955 16.4699 10.64C17.7627 11.9093 18.572 13.5899 18.7583 15.392C18.785 15.6538 18.7745 15.918 18.7271 16.1768V16.1756ZM20.5991 6.59961C20.5991 7.23613 20.3462 7.84658 19.8961 8.29667C19.4461 8.74675 18.8356 8.99961 18.1991 8.99961C17.5626 8.99961 16.9521 8.74675 16.502 8.29667C16.0519 7.84658 15.7991 7.23613 15.7991 6.59961C15.7991 5.96309 16.0519 5.35264 16.502 4.90255C16.9521 4.45247 17.5626 4.19961 18.1991 4.19961C18.8356 4.19961 19.4461 4.45247 19.8961 4.90255C20.3462 5.35264 20.5991 5.96309 20.5991 6.59961ZM5.36388 16.4276C5.24554 16.3216 5.15379 16.1893 5.09604 16.0413C5.0383 15.8933 5.01618 15.7337 5.03148 15.5756C5.18412 14.099 5.87874 12.7314 6.98107 11.7371C8.08341 10.7428 9.51519 10.1925 10.9997 10.1925C12.4842 10.1925 13.916 10.7428 15.0183 11.7371C16.1206 12.7314 16.8153 14.099 16.9679 15.5756C16.9833 15.7338 16.9612 15.8933 16.9035 16.0413C16.8457 16.1893 16.7539 16.3217 16.6355 16.4276C15.0925 17.8279 13.0827 18.6024 10.9991 18.5996C8.91582 18.6022 6.90647 17.8278 5.36388 16.4276Z"
                      fill="#0D98FE"
                    />
                  </svg>
                  <h5 className=" text-greyLight">15 Influencers</h5>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clipRule="evenodd"
                      d="M9 0.0585938C6.74566 0.0585938 4.58365 0.954127 2.98959 2.54819C1.39553 4.14224 0.5 6.30425 0.5 8.55859C0.5 10.8129 1.39553 12.9749 2.98959 14.569C4.58365 16.1631 6.74566 17.0586 9 17.0586C11.2543 17.0586 13.4163 16.1631 15.0104 14.569C16.6045 12.9749 17.5 10.8129 17.5 8.55859C17.5 6.30425 16.6045 4.14224 15.0104 2.54819C13.4163 0.954127 11.2543 0.0585938 9 0.0585938ZM13.99 3.76959C14.063 3.67338 14.0988 3.55398 14.0906 3.43346C14.0824 3.31294 14.0309 3.19945 13.9456 3.11397C13.8602 3.0285 13.7468 2.97681 13.6263 2.96847C13.5058 2.96013 13.3863 2.99569 13.29 3.06859L10.115 5.53659L8.04 7.01959C7.87027 7.14053 7.72895 7.297 7.62586 7.47813C7.52277 7.65925 7.4604 7.86066 7.44309 8.06835C7.42578 8.27603 7.45395 8.48499 7.52563 8.68068C7.59731 8.87637 7.71078 9.05408 7.85814 9.20145C8.00551 9.34881 8.18322 9.46228 8.37891 9.53397C8.5746 9.60565 8.78356 9.63381 8.99124 9.6165C9.19893 9.59919 9.40034 9.53682 9.58147 9.43373C9.76259 9.33065 9.91906 9.18932 10.04 9.01959L11.522 6.94359L13.99 3.76959Z"
                      fill="#0D98FE"
                    />
                  </svg>

                  <h5 className=" text-greyLight">2 Weeks</h5>
                </div>
              </div>
            </div>
          </div>

          <label
            htmlFor="report"
            className="block text-base font-medium text-primary mb-1 mt-4"
          >
            Campaign Report
          </label>
          <div className="w-full h-[200px] break-words overflow-auto">
            Venenatis praesent lectus mauris turpis consequat. Venenatis mauris
            justo scelerisque donec venenatis volutpat.Venenatis mauris justo
            scelerisque donec venenatis volutpat. Venenatis praesent lectus
            mauris turpis consequat. Venenatis mauris justo scelerisque donec
            venenatis volutpat.Venenatis mauris justo scelerisque donec
            venenatis volutpat. Venenatis praesent lectus mauris turpis
            consequat. Venenatis mauris justo scelerisque donec venenatis
            volutpat.Venenatis mauris justo scelerisque donec venenatis
            volutpat. . Venenatis mauris justo scelerisque donec venenatis
            volutpat.Venenatis mauris justo scelerisque donec venenatis
            volutpat.
          </div>

          <div>
            <div className="flex font-medium text-base text-blueDarker leading-6 tracking-tighter mb-2">
              <div className="hidden sm:block">Add Attachements</div>

              <div className="sm:hidden">Add Attachement(s)</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>
              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>

              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>

              <div className="relative w-[115px] h-[110px] items-center rounded-lg overflow-hidden">
                <Image
                  src="/images/socialMediaDesign.png"
                  alt="Background Image"
                  layout="fill"
                  objectFit="cover"
                  quality={100}
                />
              </div>
            </div>

            <div className=" mt-2 flex gap-2 flex-col-reverse items-center md:flex-row md:gap-2">
              <div className="hidden w-full md:block">
                <Button
                  label="Keep Campaign Active"
                  type="white"
                  onClick={() => {
                    //TODO: implement this method
                  }}
                />
              </div>

              <div className="w-full md:hidden">
                <Button
                  label="Keep Campaign Active"
                  type="link"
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
      </BrandReportsModal>

      <Button label="for brand" onClick={openBrandModal} />

      <BrandCampaignModal isOpen={isCampaignModalOpen} onClose={closePreview}>
        <div className="flex flex-col items-center text-center">
          <div className="relative w-[90px] h-[92px] rounded-lg overflow-hidden mb-4">
            <Image
              src="/images/warning.png"
              alt="Background Image"
              layout="fill"
              objectFit="cover"
              quality={100}
            />
          </div>

          <div className="font-bold text-xl mb-1 text-blueDarker">
            Complete Campaign Confirmation
          </div>

          <div className="w-full text-whiteDarker leading-6 break-words font-normal text-base">
            Are you sure you want to complete this campaign? Completing the
            campaign will bring it to an end. All ongoing activities and
            analytics associated with it will be finalized. Collaborators and
            influencers associated with this campaign will be notified, and
            analytics data for this campaign will no longer be accessible.
          </div>

          <div className="mt-4 w-full flex flex-col-reverse gap-2 items-center md:flex-row md:gap-2">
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
      </BrandCampaignModal>

      <Button label="for campaign" onClick={openCampaignModal} />



      <BrandSuccessModal isOpen={isSuccessModalOpen} onClose={closePreview}>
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
</BrandSuccessModal>


      <Button label="success" onClick={openSuccessModal} />
    </>
  );
};

export default Page;
