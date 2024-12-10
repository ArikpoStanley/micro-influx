"use client";

import { useState } from "react";

import { FaChevronRight } from "react-icons/fa";

import DeactivateDeleteAccount from "./DeactivateDeleteAccount";

export default function SecuritySettings() {
  const [isPlaceHolderOneOpen, setIsPlaceHolderOneOpen] = useState(true);
  const [isPlaceHolderTwoOpen, setIsPlaceHolderTwoOpen] = useState(false);
  const [isPlaceHolderThreeOpen, setIsPlaceHolderThreeOpen] = useState(false);

  const togglePlaceHolderOne = () => {
    setIsPlaceHolderOneOpen(!isPlaceHolderOneOpen);
  };

  const togglePlaceHolderTwo = () => {
    setIsPlaceHolderTwoOpen(!isPlaceHolderTwoOpen);
  };

  const togglePlaceHolderThree = () => {
    setIsPlaceHolderThreeOpen(!isPlaceHolderThreeOpen);
  };

  return (
    <div className="">
      <div
        className="flex cursor-pointer items-center justify-between border-b px-6"
        onClick={togglePlaceHolderOne}
      >
        <h2 className="pb-6 pt-4 text-lg font-medium">Place Holder</h2>

        <FaChevronRight className="transform text-blueDarker transition-transform" />
      </div>
      <div
        className="flex cursor-pointer items-center justify-between border-b px-6"
        onClick={togglePlaceHolderTwo}
      >
        <h2 className="pb-6 pt-4 text-lg font-medium">Place Holder</h2>
        <FaChevronRight className="transform text-blueDarker transition-transform" />
      </div>

      <div
        className="flex cursor-pointer items-center justify-between border-b px-6"
        onClick={togglePlaceHolderThree}
      >
        <h2 className="pb-6 pt-4 text-lg font-medium">Place Holder</h2>
        <FaChevronRight className="transform text-blueDarker transition-transform" />
      </div>

      <div className="hidden xl:block">
        <DeactivateDeleteAccount />
      </div>
    </div>
  );
}
