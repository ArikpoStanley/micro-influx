"use client";

import Link, { LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode } from "react";

import { useGlobalStore } from "@/stores/globalStore";

interface TransitionLinkProps extends LinkProps {
  children: ReactNode;
  href: string;
  className: string;
}
const LinkTransition = ({
  children,
  href,
  className,
  ...props
}: TransitionLinkProps) => {
  const router = useRouter();
  const pathName = usePathname();
  const { setShowSideNav } = useGlobalStore((state) => ({
    setShowSideNav: state.setShowSideNav,
  }));
  const handleClick = (e: unknown) => {
    if (pathName === href) return;
    setShowSideNav("false");
    if (!document.startViewTransition) {
      router.push(href);
      return;
    } else {
      if (e instanceof MouseEvent) {
        e.preventDefault();
      }
      document.startViewTransition(() => {
        router.push(href);
      });
    }
  };
  return (
    <Link prefetch onClick={handleClick} href={href} {...props}>
      <div className={className}>{children}</div>
    </Link>
  );
};

export default LinkTransition;
