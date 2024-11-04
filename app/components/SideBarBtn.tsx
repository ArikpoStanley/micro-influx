"use client";

import { useUserStore } from "@/stores/userSlice.ts";

import { SideButtonProps } from "../types";
import LinkTransition from "./LinkTransition";

export default function SideBarBtn({ option }: { option: SideButtonProps }) {
  // const userType = useGlobalStore((state) => state.userType);
  const userType = useUserStore((state) => state.userType);

  const optionPath = option.hasVariant
    ? `${option.path}/${userType}`
    : option.path;

  return (
    <LinkTransition
      href={optionPath}
      className={`mb-1 flex w-full items-center gap-4 rounded-md px-4 py-3 md:px-[18px] ${option.active ? "bg-primary text-white" : "bg-white text-navyBlueNormal"}`}
    >
      {option?.icon}
      <p className="text-[13px] md:text-[16px] md:font-medium">
        {option?.name}
      </p>
    </LinkTransition>
  );
}
