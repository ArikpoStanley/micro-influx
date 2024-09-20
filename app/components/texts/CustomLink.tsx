"use client";

import Link from "next/link";
import React, { AnchorHTMLAttributes, FC } from "react";

import { twMerge } from "tailwind-merge";
import { UrlObject } from "url";

type CustomLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string | UrlObject;
  as?: string | UrlObject;
  passHref?: boolean;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  locale?: string | false;
  children: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
};

const CustomLink: FC<CustomLinkProps> = ({
  href,
  as,
  passHref,
  replace,
  scroll = true,
  shallow,
  locale,
  className = "",
  children,
  rightIcon,
  leftIcon,
  ...props
}) => {
  return (
    <Link
      href={href}
      as={as}
      passHref={passHref}
      replace={replace}
      scroll={scroll}
      shallow={shallow}
      locale={locale}
      className={twMerge(
        "underline-animation flex items-center justify-center font-medium text-blueNormal",
        className
      )}
      {...props}
    >
      {leftIcon && <div className="mr-2">{leftIcon}</div>}
      {children}
      {rightIcon && <div className="ml-2">{rightIcon}</div>}
    </Link>
  );
};

export default CustomLink;
