import EditBtn from '@/components/buttons/EditBtn'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import { announceIcon, dot, editIcon, locatonIcon, verifiedIcon } from '@/helpers/svgs'
import Image from 'next/image'

export default function ProfileHeader() {
    return (
        <div className=''>
            <header className='hidden minDesktop:flex justify-between'>
                <h3 className='text-primary text-[31px] font-medium'>My Profile</h3>
                <HeaderNotifBtns />
            </header>

            {/* Mobile Header */}
            <header className='pr-1'>
                <div className='minDesktop:hidden flex justify-between'>
                    <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
                    <h3 className='text-primary font-medium'>My Profile</h3>
                    <HeaderNotifBtns />
                </div>
            </header>

            <div className='minDesktop:h-[324px] mt-4 mb-2 shadow p-0 rounded-xl relative'>
                <div className='bg-[url("/images/profile-page-bg.png")] bg-cover h-1/2 m-0 rounded-t-xl'>
                </div>
                <div className='absolute right-6 mt-6'>
                    <EditBtn options={{name: 'Edit Profile', path: '#', type: 'primary', icon: editIcon()}} />
                </div>
                <div className='flex justify-between items-end px-6'>
                    <div className='mt-[85px] font-medium'>
                        <div className='flex items-center gap-2'>
                            <h6 className='text-2xl'>Michael Adebayo</h6>
                            <div>{verifiedIcon()}</div>
                        </div>
                        <div className='flex gap-4 items-center'>
                            <p>Lifestyle Influencer</p>
                            <div>{dot()}</div>
                            <p>Software Engineer</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-10 font-medium'>
                        <div className='flex'>
                            <div>{announceIcon()}</div>
                            <p>63 Successful Campaigns</p>
                        </div>
                        <div className='flex'>
                            <div>{locatonIcon()}</div>
                            <p>Abuja, Nigeria</p>
                        </div>
                    </div>
                </div>
                 <div className='rounded-full border-4 border-white absolute top-1/4 left-6'>
                     <Image height={160} width={160} src='/images/olivia-dp.png' alt='Olivia Profile display' className='rounded-full relative' />
                     <div className='w-[16px] h-[16px] border-2 border-white bg-[#29B0A4] rounded-full absolute bottom-5 right-2' />
                 </div>
            </div>
        </div>
    )
}
