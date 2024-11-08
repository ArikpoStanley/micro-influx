"use client";

import React, { useState } from "react";
import { InfluencerReportsModal } from "@/components/modals/InfluencerReportsModal";
import InfluencerHeaderCard from "@/messages/components/InfluencerHeaderCard";

const InfluencerModals = () => {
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
      <InfluencerHeaderCard data={chatHeaderData} showModal={openModal} />

      <div>Brand modals</div>
      <InfluencerReportsModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};

export default InfluencerModals;
