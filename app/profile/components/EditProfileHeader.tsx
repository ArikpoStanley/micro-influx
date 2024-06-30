import EditBtn from '@/components/buttons/EditBtn'
import HeaderNotifBtns from '@/components/buttons/HeaderNotifBtns'
import { announceIcon, dot, editIcon, locatonIcon, verifiedIcon } from '@/helpers/svgs'
import Image from 'next/image'

export default function EditProfileHeader() {
    return (
        <div className=''>
            <div className='h-[301px] minDesktop:h-[324px] my-1 minDesktop:mt-4 minDesktop:mb-2 relative -mx-4 minDesktop:-ml-0'>
                <div className='bg-[url("/images/profile-page-bg.png")] bg-cover h-[40%] minDesktop:h-1/2 m-0 minDesktop:rounded-t-xl'>
                </div>
                 <div className='rounded-full border-4 border-white absolute top-[25%] minDesktop:top-1/4 left-6'>
                     <Image height={160} width={160} src='/images/olivia-dp.png' alt='Olivia Profile display' className='rounded-full relative w-[100px] h-[100px] minDesktop:w-[160px] minDesktop:h-[160px]' />
                     <div className='w-[16px] h-[16px] border-2 border-white bg-[#29B0A4] rounded-full absolute bottom-5 -right-0.5 minDesktop:right-2' />
                 </div>
            </div>
        </div>
    )
}
