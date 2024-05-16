import React from 'react'
import Logo from './logo'
import { usePathname } from 'next/navigation'
import AuthButton from './buttons/AuthButton';
import { ButtonOptionProps, LinkProps } from '@/types';
import { hamburgerMenu } from '@/helpers/svgs';

export default function Header() {
    const pathname = usePathname();

    const links: Array<LinkProps> = [
        { name: 'Home', path: '/', active: pathname === '/' },
        { name: 'How it Works', path: '/how-it-works', active: pathname === '/how-it-works' },
        {name: 'Contact Us', path: '/contact-us', active: pathname === '/contact-us'}
    ];

    const authOptions: Array<ButtonOptionProps> = [
        {name: 'Login', path: '/login', type: 'primary'},
        {name: 'Sign Up', path: '/signup', type: 'secondary'},
    ]

    return (
        <div className='flex justify-between items-center'>
            <Logo />
            <button className='minDesktop:hidden'>{hamburgerMenu()}</button>
            <div className='hidden minDesktop:flex gap-8 xl:gap-10'>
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
