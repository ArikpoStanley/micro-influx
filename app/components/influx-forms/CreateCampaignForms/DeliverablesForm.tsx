import { Button } from '@/components/buttons'
import { InputField, RadioButton } from '@/components/inputs'
import { Heading } from '@/components/texts'
import React from 'react'
import FormSelect from '../FormSelect'
import Badge from '@/components/texts/Badge'
import Image from 'next/image'
import { GoDotFill } from "react-icons/go";
type DeliverablesFormProps = {
  onClick?: () => void
}

const channels = [
  {
    channel: 'Any preferred Platform can be used'
  },
  {
    channel: 'Facebook',
    logo: 'Facebook'
  },
  {
    channel: 'Youtube',
    logo: 'Youtube'
  },
  {
    channel: 'Tiktok',
    logo: 'Tiktok'
  },
  {
    channel: 'Twitch',
    logo: 'Twitch'
  },
  {
    channel: 'Other Channels'
  },
]

const preferredChannles = ['Newsletter', 'Podcast', 'Twitch']

function DeliverablesForm({ onClick }: DeliverablesFormProps) {
  return (
    <form className='text-whiteDarker'>
      <div className=''>
        <p className='text-whiteDark font-medium'> Deliverables</p>
        <Heading className='font-medium py-2 text-[18px]'>In ornare venenatis quam sodales tincidunt malesuada.</Heading>
        <p className='text-base font-normal'>Dui purus urna iaculis quam quam. Nibh habitant nec tristique maecenas mauris. Lorem interdum orci eget elementum ac in.</p>
      </div>

      <div className='flex flex-col gap-4 mt-6 mb-6'>
        <label className='text-base font-medium text-blueDarker'>What are your expectation for this campaign? *</label>
        <textarea className='border border-whiteDark rounded-lg' rows={30} cols={10}></textarea>
      </div>

      <div>
        <Heading className='text-[18px] font-bold'>Select preferred channels if you have any</Heading>
        <p className='text-sm text-whiteDarker font-normal'>This would help influencers satisfy you better</p>
        <div>
          {channels.map((channel, idx) => (
            <div className='flex gap-[10px] py-2' key={idx}>
              <RadioButton name={'channels'} className='size-4 checked:border-[4px] border' />
              {channel.logo && (
                <Image src={`/images/socials/${channel.logo}.png`} alt='' width={24}
                  height={24} className='size-6' />
              )}
              <label htmlFor="" className='text-blueDarker font-medium text-base'>{channel.channel}</label>
            </div>
          ))}
        </div>

      </div>

      <div className='mt-4'>
        <InputField placeholder='Enter other preferred channels here' />
        <div className='flex gap-2 mt-2'>
          {preferredChannles.map((channel, idx) => (
            <p key={idx} className='text-sm font-normal text-blueDarker flex items-center gap-2'>
              <GoDotFill />
              {channel}
            </p>
          ))}
        </div>
      </div>


      <div className='flex gap-4 mt-10'>
        <Button onClick={onClick} variant='white'>Back</Button>
        <Button onClick={onClick}>Next</Button>
      </div>    </form>
  )
}

export default DeliverablesForm