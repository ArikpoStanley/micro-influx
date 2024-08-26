import { closeMenu, languageIcon } from '@/helpers/svgs'
import { ButtonOptionProps, LinkProps } from '@/types'
import React, { useEffect, useRef } from 'react'
import AuthButton from './buttons/AuthButton'
import { languages, legals } from '@/data/appData'

const authOptions: Array<ButtonOptionProps> = [
    { name: 'Login', path: '/login', type: 'outline' },
    { name: 'Sign Up', path: '/signup', type: 'secondary' },
]

export default function MobileSideMenu({ links, setShowMenu, showMenu }: { links: Array<LinkProps>, setShowMenu: Function, showMenu: boolean }) {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current &&!ref.current.contains(event.target as Node)) {
                setShowMenu(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [setShowMenu]);
    return (
        <div ref={ref} className={`fixed ${showMenu ? '' : 'translate-x-full'} minDesktop:hidden transition duration-500 top-0 right-0 w-4/5 -mr-4 min-h-screen rounded-s-3xl z-50 bg-primary backdrop-blur-md bg-opacity-80 py-16 px-11 flex flex-col gap-16 items-center text-white`}>
            <button onClick={() => setShowMenu(false)}>{closeMenu()}</button>
            <div className="text-center flex flex-col gap-4">
                {links.map((link, idx) => (
                    <a className={`${link.active ? 'text-white' : 'text-[#BFBFBF]'} block text-xl font-medium`} href={link.path} key={idx} onClick={() => setShowMenu(false)}>{link.name}</a>
                ))}
            </div>
            <div className='w-full flex flex-col gap-2'>
                {authOptions.map((option, idx) => (<AuthButton options={option} key={idx} />))}
            </div>
        </div>
    )
}
