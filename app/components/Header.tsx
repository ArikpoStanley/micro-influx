'use client'
import React, { useState } from 'react'
import Logo from './logo'
import { usePathname } from 'next/navigation'
import AuthButton from './buttons/AuthButton';
import { ButtonOptionProps, LinkProps } from '@/types';
import { hamburgerMenu } from '@/helpers/svgs';
import MobileSideMenu from './MobileSideMenu';
import { ROUTES } from '@/routes';
import useHash from '@/hooks/useHash';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { cn } from '@/helpers/utility';

export default function Header() {
    const pathname = usePathname();
    const hash = useHash();
    const [showMenu, setShowMenu] = useState(false);
    const { scrollY } = useScroll()
    const [scrollProgress, setScrollProgress] = useState(scrollY.get())

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrollProgress(latest)
    })


    const links: Array<LinkProps> = [
        { name: 'Home', path: '/', active: pathname == '/' && hash === '' },
        { name: 'How it Works', path: '#how-it-works', active: hash === 'how-it-works' },
        { name: 'Contact Us', path: '#contact-us', active: hash === 'contact-us' }
    ];

    const authOptions: Array<ButtonOptionProps> = [
        { name: 'Login', path: ROUTES.LOGIN, type: 'primary' },
        { name: 'Sign Up', path: ROUTES.REGISTRATION, type: 'secondary' },
    ]

    return (
        <div className={cn('flex justify-between items-center', scrollProgress < 230 ? 'header-initial' : 'header-scrolled')}>
            <Logo />
            <button onClick={() => setShowMenu(!showMenu)} className='minDesktop:hidden'>{hamburgerMenu()}</button>
            <MobileSideMenu links={links} setShowMenu={setShowMenu} showMenu={showMenu} />
            <div className='hidden minDesktop:flex gap-8 xl:gap-10 font-thin'>
                {links.map((link, idx) => (
                    <a className={link.active ? 'text-primary font-semibold' : 'text-whiteDarker'} href={link.path} key={idx}>{link.name}</a>
                ))}
            </div>
            <div className='hidden minDesktop:flex gap-4'>
                {authOptions.map((option, idx) => (<AuthButton options={option} key={idx} />))}
            </div>
        </div>
    )
}
