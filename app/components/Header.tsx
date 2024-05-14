import React from 'react'
import Logo from './logo'
import { usePathname } from 'next/navigation'
import path from 'path';

export default function Header() {
    const pathname = usePathname();

    const links = [
        { name: 'Home', path: '/', active: pathname === '/' },
        { name: 'How it Works', path: '/how-it-works', active: pathname === '/how-it-works' },
        {name: 'Contact Us', path: '/contact-us', active: pathname === '/contact-us'}
    ]
    return (
        <div className='flex justify-between items-center'>
            <Logo />
            <div className='flex gap-10'>
                {links.map((link, idx) => (
                    <a className={link.active ? 'text-primary font-medium' : 'text-[#BFBFBF]'} href={link.path} key={idx}>{link.name}</a>
                ))}
            </div>
            <div></div>
        </div>
    )
}
