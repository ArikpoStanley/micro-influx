'use client'
import React, { useState } from 'react'
import Logo from './logo'
import { usePathname } from 'next/navigation'
import AuthButton from './buttons/AuthButton';
import { ButtonOptionProps, LinkProps } from '@/types';
import { hamburgerMenu } from '@/helpers/svgs';
import MobileSideMenu from './MobileSideMenu';
import { ROUTES } from '@/routes';

export default function Header() {
    const pathname = usePathname();
    const [showMenu, setShowMenu] = useState(false);  

    const links: Array<LinkProps> = [
        { name: 'Home', path: '/', active: pathname === '/' },
        { name: 'How it Works', path: '#how-it-works', active: pathname === '/how-it-works' },
        {name: 'Contact Us', path: '#contact-us', active: pathname === '/contact-us'}
    ];

    const authOptions: Array<ButtonOptionProps> = [
        {name: 'Login', path: ROUTES.LOGIN, type: 'primary'},
        {name: 'Sign Up', path: ROUTES.REGISTATION, type: 'secondary'},
    ]

    return (
        <div className='flex justify-between items-center relative'>
            <Logo />
            <button onClick={() => setShowMenu(!showMenu)} className='minDesktop:hidden'>{hamburgerMenu()}</button>
            <MobileSideMenu links={links} setShowMenu={setShowMenu} showMenu={showMenu} />
            <div className='hidden minDesktop:flex gap-8 xl:gap-10 font-thin'>
                {links.map((link, idx) => (
                    <a className={link.active ? 'text-primary font-semibold' : 'text-[#BFBFBF]'} href={link.path} key={idx}>{link.name}</a>
                ))}
            </div>
            <div className='hidden minDesktop:flex gap-4'>
                {authOptions.map((option, idx) => (<AuthButton options={option} key={idx} />))}
            </div>
        </div>
    )
}
