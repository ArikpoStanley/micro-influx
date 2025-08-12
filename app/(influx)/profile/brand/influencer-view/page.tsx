"use client";

import React from "react";

import { Heading } from "@/components/texts";

import InfluencerReviewSection from "../../components/InfluencerReviewSection";
import ProfileHeader from "../../components/ProfileHeader";

export default function ProfiePage() {
  return (
    <>
      <header className="hidden justify-between minDesktop:flex">
        <div className="flex items-center">
          <Heading>Ongoing Campaigns /</Heading>
          <Heading className="text-xl">
            TechGuru Tech Review Series / Profile
          </Heading>
        </div>
      </header>
      <div className="mb-4">
        <ProfileHeader editOption={false} />
      </div>
      <div className="">
        <InfluencerReviewSection />
      </div>
    </>
  );
}
