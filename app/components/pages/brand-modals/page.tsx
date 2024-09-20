"use client";

import React, { useState } from "react";

import { BrandReportsModal } from "@/components/modals/BrandReportsModal";
import BrandHeaderCard from "@/messages/components/BrandHeaderCard";

const BrandModals = () => {
  const chatHeaderData = {
    campaignTitle: "Campaign Title",
    brandName: "Brand Name",
    image: "/images/campaign1.png",
  };

  const [isModalOpen, setIsModalOpen] = useState(true);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <BrandHeaderCard data={chatHeaderData} showModal={openModal} />

      <div>Brand modals</div>
      <BrandReportsModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};

export default BrandModals;
