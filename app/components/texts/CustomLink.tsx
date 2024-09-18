'use client'
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { UrlObject } from 'url';
import React, { AnchorHTMLAttributes, FC } from 'react';
import { twMerge } from 'tailwind-merge';

type CustomLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string | UrlObject;
  as?: string | UrlObject;
  passHref?: boolean;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  locale?: string | false;
  children: React.ReactNode;
  rightIcon?: React.ReactNode,
  leftIcon?: React.ReactNode,
};

const CustomLink: FC<CustomLinkProps> = ({
  href,
  as,
  passHref,
  replace,
  scroll = true,
  shallow,
  locale,
  className = '',
  children,
  rightIcon,
  leftIcon,
  ...props
}) => {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      as={as}
      passHref={passHref}
      replace={replace}
      scroll={scroll}
      shallow={shallow}
      locale={locale}
      className={twMerge('text-blueNormal font-medium underline-animation flex justify-center items-center', className)}
      {...props}
    >
      {leftIcon && (
        <div className='mr-2'>
          {leftIcon}
        </div>
      )}
      {children}
      {rightIcon && (
        <div className='ml-2'>
          {rightIcon}
        </div>
      )}
    </Link>
  );
};

export default CustomLink;
