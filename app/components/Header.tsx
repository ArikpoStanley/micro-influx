"use client";

import { usePathname } from "next/navigation";
import React, { useState } from "react";

import { useMotionValueEvent, useScroll } from "framer-motion";

import { hamburgerMenu } from "@/helpers/svgs";
import { cn } from "@/helpers/utility";
import useHash from "@/hooks/useHash";
import { ROUTES } from "@/routes";
import { ButtonOptionProps, LinkProps } from "@/types";

import MobileSideMenu from "./MobileSideMenu";
import AuthButton from "./buttons/AuthButton";
import Logo from "./logo";

export default function Header() {
  const pathname = usePathname();
  const hash = useHash();
  const [showMenu, setShowMenu] = useState(false);
  const { scrollY } = useScroll();
  const [scrollProgress, setScrollProgress] = useState(scrollY.get());

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrollProgress(latest);
  });

  const links: Array<LinkProps> = [
    { name: "Home", path: "/", active: pathname == "/" && hash === "" },
    {
      name: "How it Works",
      path: "#how-it-works",
      active: hash === "how-it-works",
    },
    { name: "Contact Us", path: "#contact-us", active: hash === "contact-us" },
  ];

  const authOptions: Array<ButtonOptionProps> = [
    { name: "Login", path: ROUTES.LOGIN, type: "primary" },
    { name: "Sign Up", path: ROUTES.REGISTRATION, type: "secondary" },
  ];

  return (
    <div
      className={cn(
        "flex items-center justify-between",
        scrollProgress < 230 ? "header-initial" : "header-scrolled"
      )}
    >
      <Logo />
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="minDesktop:hidden"
      >
        {hamburgerMenu()}
      </button>
      <MobileSideMenu
        links={links}
        setShowMenu={setShowMenu}
        showMenu={showMenu}
      />
      <div className="hidden gap-8 font-thin xl:gap-10 minDesktop:flex">
        {links.map((link, idx) => (
          <a
            className={
              link.active ? "font-semibold text-primary" : "text-whiteDarker"
            }
            href={link.path}
            key={idx}
          >
            {link.name}
          </a>
        ))}
      </div>
      <div className="hidden gap-4 minDesktop:flex">
        {authOptions.map((option, idx) => (
          <AuthButton options={option} key={idx} />
        ))}
      </div>
    </div>
  );
}
