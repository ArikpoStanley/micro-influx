"use client";

import { hamburgerMenu } from "@/helpers/svgs";
import { useGlobalStore } from "@/stores/globalStore";

export default function HamburgerTrigger() {
  const { setShowSideNav } = useGlobalStore((state) => ({
    setShowSideNav: state.setShowSideNav,
  }));
  return (
    <button
      className="minDesktop:hidden"
      onClick={() => setShowSideNav("true")}
    >
      {hamburgerMenu()}
    </button>
  );
}
