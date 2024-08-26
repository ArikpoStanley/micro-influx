'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import React from 'react'
import SocialIcon from './socialIcon'
import { socialIcons } from '@/data/appData'
import { languageIcon } from '@/helpers/svgs'
import { languages, legals } from '@/data/appData'

export default function Footer() {
    const socialVariants = {
        animate: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }),
        hidden: { opacity: 0, y: 5 },
    }
    return (
        <div className='mt-28' id='contact-us'>
            <div className='minDesktop:grid grid-cols-2 mb-12 gap-8'>
                <div className='w-full ipadMiniAbove:max-w-[300px]'>
                    <h3 className='text-[31px] minDesktop:text-[40px] font-black w-fit mb-2 text-blueNormal'>Micro-Influx</h3>
                    <p className='text-whiteDarker '>Influencers, showcase your unique style and achievements with personalized profiles that highlight your reach, engage</p>
                    <div className='flex gap-[16px] mt-5 mb-14 minDesktop:mt-7'>
                        {socialIcons.map((icon, idx) => (
                            <motion.div variants={socialVariants} initial={'hidden'} custom={idx} whileInView={'animate'} whileHover={{ scale: 1.2 }} key={idx}>
                                <SocialIcon icon={icon} />
                            </motion.div>
                        ))}
                    </div>
                </div>
                <div className='w-full'>
                    <h5 className='text-2xl mb-6 text-whiteDarker'>Resources</h5>
                    <div className='minDesktop:flex-row flex-col flex justify-between font-thin text-whiteDarker midDesktop:text-md font-sf'>
                        <a href='#'>Plugin horizontal</a><br />
                        <a href='#'>Figjam align</a><br />
                        <a href='#'>Prototype duplicate</a><br />
                    </div>
                </div>
            </div>
            <div className="bg-blueish minDesktop:flex-row flex-col gap-y-10 flex justify-between items-start -mx-4 p-10">
                <div className="">
                    <div className="flex gap-2 items-center mb-2">
                        {languageIcon()}
                        <h6 className='text-primary midDesktop:text-xl'>Choose Language</h6>
                    </div>
                    <div className='flex gap-8 xl:gap-10 font-thin'>
                        {languages.map((language, idx) => (
                            <button className={language.active ? 'text-[#0D98FE]' : 'text-whiteDark'} key={idx}>{language.name}</button>
                        ))}
                    </div>
                </div>
                <div className="">
                    <h6 className='text-primary midDesktop:text-xl mb-4'>Legal</h6>
                    <div className='flex gap-8 xl:gap-10 font-thin'>
                        {legals.map((link, idx) => (
                            <button className={'text-whiteDark'} key={idx}>{link.name}</button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
