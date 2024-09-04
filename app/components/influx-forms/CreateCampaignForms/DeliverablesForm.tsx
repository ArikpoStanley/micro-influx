import { Button } from '@/components/buttons'
import { InputField } from '@/components/inputs'
import { Heading } from '@/components/texts'
import React from 'react'
import FormSelect from '../FormSelect'
import Badge from '@/components/texts/Badge'

type DeliverablesFormProps = {
  onClick?: () => void
}

function DeliverablesForm({ onClick }: DeliverablesFormProps) {
  return (
    <form className='text-whiteDarker'>
      <div className=''>
        <p className='text-whiteDark font-medium'> Overview</p>
        <Heading className='font-medium py-2 text-[18px]'>Let’s Start with a strong title and campaign type.</Heading>
        <p className='text-base font-normal'>This helps your job post stand out to the right candidates. it’s the first thing they’ll see, so make it count!</p>
      </div>

      <div className='flex flex-col gap-4 mt-6 mb-6'>
        <InputField label='Campaign Title*' placeholder='Enter your campaign title here' />
        <FormSelect label='Campaign Type*' placeholder='Enter your campaign title here' options={[]} />
      </div>
      <Badge className='text-start text-sm font-medium mb-10'>We would match you with candidate that specialize in your Campaign category</Badge>

      <Button onClick={onClick}>Next</Button>
    </form>
  )
}

export default DeliverablesForm