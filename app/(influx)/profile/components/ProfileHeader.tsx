import EditBtn from '@/components/buttons/EditBtn'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import { Heading } from '@/components/texts'
import { announceIcon, dot, editIcon, locatonIcon, verifiedIcon } from '@/helpers/svgs'
import Image from 'next/image'

type ProfileHeaderProps = {
    editOption?: boolean
}

export default function ProfileHeader({ editOption = true }: ProfileHeaderProps) {
    return (
        <div className='bg-white pb-6 rounded-xl shadow'>
            {/* Mobile Header */}
            <header className='pr-1'>
                <div className='minDesktop:hidden flex justify-between'>
                    <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
                    <h3 className='text-primary font-medium'>My Profile</h3>
                    <HeaderNotifBtns />
                </div>
            </header>

            <div className='h-[301px] my-1 p-0 relative minDesktop:-ml-0'>
                <div className='bg-[url("/images/profile-page-bg.png")] w-full bg-cover h-[40%] minDesktop:h-1/2 m-0 minDesktop:rounded-t-xl'>
                </div>
                {
                    editOption ? (<div className='absolute right-6 -mt-12 minDesktop:mt-6'>
                        <EditBtn options={{ name: 'Edit Profile', path: '/profile/edit', type: 'primary', icon: editIcon() }} />
                    </div>) : null
                }

                <div className='minDesktop:flex justify-between items-end px-6 border-none'>
                    <div className='mt-16 minDesktop:mt-[85px] font-medium'>
                        <div className='flex items-center gap-2'>
                            <Heading className='text-xl md:text-[25px]'>Michael John</Heading>
                            <div>{verifiedIcon()}</div>
                        </div>
                        <div className='flex gap-4 items-center text-sm minDesktop:text-base mt-1 text-whiteDarker font-medium'>
                            <p>DevHeit</p>
                            <div>{dot()}</div>
                            <p>Software Engineer</p>
                        </div>
                    </div>
                    <div className='minDesktop:flex text-noemal minDesktop:text-base text-blueDarker items-center gap-10 font-medium'>
                        <div className='flex gap-2 my-2 minDesktop:my-0'>
                            <div>{announceIcon()}</div>
                            <p>63 Successful campaigns</p>
                        </div>
                        <div className='flex gap-2 mt-2 minDesktop:my-0'>
                            <div>{locatonIcon()}</div>
                            <p>Abuja, Nigeria</p>
                        </div>
                    </div>
                </div>
                <div className='rounded-full border-4 border-white absolute top-[25%] minDesktop:top-1/4 left-6'>
                    <Image height={160} width={160} src='/images/olivia-dp.png' alt='Olivia Profile display' className='rounded-full relative w-[100px] h-[100px] minDesktop:w-[160px] minDesktop:h-[160px]' />
                    <div className='w-[16px] h-[16px] border-2 border-white bg-[#29B0A4] rounded-full absolute bottom-5 -right-0.5 minDesktop:right-2' />
                </div>
            </div>
        </div>
    )
}
