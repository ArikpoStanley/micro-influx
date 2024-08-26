import { FacebookIconColored, InstagramIconColored, LinkedinIconColored, TwitterIconColored } from '@/helpers/svgs'
import { SocialIconProps } from '@/types'
import React from 'react'

export default function socialIcon({ icon }: { icon: SocialIconProps }) {
  const icons: {[n:string]: () => React.ReactNode} = {
    X: TwitterIconColored,
    Facebook: FacebookIconColored,
    Instagram: InstagramIconColored,
    LinkedIn: LinkedinIconColored,
  }
  return (
    <a href={icon.url} target='_blank' className='w-[40px] h-[40px] rounded-full shadow-lg flex items-center justify-center'>
      <div className="w-[23px] h-[23px] flex justify-center items-center">{icons[icon.name]()}</div>
    </a>
  )
}
