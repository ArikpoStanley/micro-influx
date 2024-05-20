import Image from 'next/image'
import React from 'react'
import SocialIcon from './socialIcon'
import { socialIcons } from '@/data/appData'
import { languageIcon } from '@/helpers/svgs'

export default function Footer() {
    const languages = [
        {name: "English", active: true},
        {name: "Espanol", active: false},
        {name: "Italiano", active: false},
    ];

    const legals = [
        {name: "Terms and Condition", path: '#'},
        {name: "Privacy Policy", path: '#'},
    ]

    return (
        <div className='mt-28'>
            <div className='minDesktop:grid grid-cols-2 mb-12 gap-8'>
                <div className='w-full'>
                    <h3 className='text-[31px] minDesktop:text-[40px] font-black w-fit mb-4 minDesktop:mb-10 text-primary'>Micro-Influx</h3>
                    <p className='text-grayish midDesktop:text-[20px] leading-[32px]'>Influencers, showcase your unique style and achievements with personalized profiles that highlight your reach, engage</p>
                    <div className='flex gap-6 my-14 minDesktop:mt-9'>
                        {socialIcons.map((icon, idx) => (<SocialIcon icon={icon} key={idx} />))}
                    </div>
                </div>
                <div className='w-full'>
                    <h5 className='text-2xl font-bold mb-6'>Resources</h5>
                    <div className='minDesktop:flex-row flex-col flex justify-between text-grayish midDesktop:text-xl'>
                        <a href='#'>Plugin horizontal</a><br/>
                        <a href='#'>Figjam align</a><br/>
                        <a href='#'>Prototype duplicate</a><br/>
                    </div>
                </div>
            </div>
            <div className="bg-blueish minDesktop:flex-row flex-col gap-y-10 flex justify-between items-start minDesktop:-mx-20 -mx-10 p-10">
                <div className="">
                    <div className="flex gap-2 items-center mb-2">
                        {languageIcon()}
                        <h6 className='text-primary midDesktop:text-xl font-bold'>Choose Language</h6>
                    </div>
                    <div className='flex gap-8 xl:gap-10'>
                        {languages.map((language, idx) => (
                            <button className={language.active ? 'text-[#0D98FE]' : 'text-grayish'} key={idx}>{language.name}</button>
                        ))}
                    </div>
                </div>
                <div className="">
                    <h6 className='text-primary midDesktop:text-xl font-bold mb-4'>Legal</h6>
                    <div className='flex gap-8 xl:gap-10'>
                        {legals.map((link, idx) => (
                            <button className={'text-grayish'} key={idx}>{link.name}</button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
