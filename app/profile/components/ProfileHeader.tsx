import EditBtn from '@/components/buttons/EditBtn'
import HeaderNotifBtns, { HeaderNotifBtnsMobile } from '@/components/buttons/HeaderNotifBtns'
import MediumBtn from '@/components/buttons/MediumBtn'
import SearchBar, { SearchBarMobile } from '@/components/SearchBar'
import { editIcon, messageNotificationIcon, notificationIcon, plusIcon, verifiedIcon } from '@/helpers/svgs'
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
                <div>
                    <div className='mt-[85px] ml-6 font-medium'>
                        <div className='flex items-center gap-2'>
                            <h6 className='text-2xl'>Olivia Jacobs</h6>
                            <div>{verifiedIcon()}</div>
                        </div>
                        <p>Lifestyle Influencer</p>
                    </div>
                </div>
                 <Image height={160} width={160} src='/images/olivia-dp.png' alt='Olivia Profile display' className='rounded-full border-4 border-white absolute top-1/4 left-6' />
            </div>
        </div>
    )
}
