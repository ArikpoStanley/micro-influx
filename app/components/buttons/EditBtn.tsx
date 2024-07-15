import { ButtonOptionProps } from '@/types'

export default function EditBtn({options}: {options: ButtonOptionProps}) {
  return (
    <a href={options.path} className='bg-primary text-[13px] minDesktop:text-base flex gap-2 items-center justify-center text-white py-2 px-3 rounded-md'>
        <div>{options.icon}</div>
        <p>Edit Profile</p>
    </a>
  )
}
