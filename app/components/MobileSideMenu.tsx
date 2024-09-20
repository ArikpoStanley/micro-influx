import React, { useEffect, useRef } from "react";

import { languages, legals } from "@/data/appData";
import { closeMenu, languageIcon } from "@/helpers/svgs";
import { ButtonOptionProps, LinkProps } from "@/types";

import AuthButton from "./buttons/AuthButton";

const authOptions: Array<ButtonOptionProps> = [
  { name: "Login", path: "/login", type: "outline" },
  { name: "Sign Up", path: "/signup", type: "secondary" },
];

export default function MobileSideMenu({
  links,
  setShowMenu,
  showMenu,
}: {
  links: Array<LinkProps>;
  setShowMenu: Function;
  showMenu: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setShowMenu]);
  return (
    <div
      ref={ref}
      className={`fixed ${showMenu ? "" : "translate-x-full"} right-0 top-0 z-50 -mr-4 flex min-h-screen w-4/5 flex-col items-center gap-16 rounded-s-3xl bg-primary bg-opacity-80 px-11 py-16 text-white backdrop-blur-md transition duration-500 minDesktop:hidden`}
    >
      <button onClick={() => setShowMenu(false)}>{closeMenu()}</button>
      <div className="flex flex-col gap-4 text-center">
        {links.map((link, idx) => (
          <a
            className={`${link.active ? "text-white" : "text-[#BFBFBF]"} block text-xl font-medium`}
            href={link.path}
            key={idx}
            onClick={() => setShowMenu(false)}
          >
            {link.name}
          </a>
        ))}
      </div>
      <div className="flex w-full flex-col gap-2">
        {authOptions.map((option, idx) => (
          <AuthButton options={option} key={idx} />
        ))}
      </div>
    </div>
  );
}
