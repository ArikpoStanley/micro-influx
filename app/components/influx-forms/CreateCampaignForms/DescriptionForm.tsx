import { Button } from '@/components/buttons'
import { InputField } from '@/components/inputs'
import { Heading } from '@/components/texts'
import React from 'react'
import FormSelect from '../FormSelect'
import Badge from '@/components/texts/Badge'
import FormTextArea from '../FormTextArea'

type DescriptionFormProps = {
  onClick?: () => void
}

function DescriptionForm({ onClick }: DescriptionFormProps) {
  return (
    <form className='text-whiteDarker'>
      <div className=''>
        <p className='text-whiteDark font-medium'>Description</p>
        <Heading className='font-medium py-2 text-[18px]'>Let’s Start with a strong title and campaign type.</Heading>
        <p className='text-base font-normal'>This helps your job post stand out to the right candidates. it’s the first thing they’ll see, so make it count!</p>
      </div>

      <div className='flex flex-col gap-4 mt-6 mb-6'>
        <FormTextArea label='Goals and Objectives*' placeholder='Enter your campaign title here' />
        <FormSelect label='Search or add up to 10 skills' placeholder='Enter Goals and Objectives here' options={[]} />
      </div>
      <Badge className='text-start text-sm font-medium mb-10'>For the best results, add 3-5 skillscategory</Badge>
      <div className='flex gap-4'>
        <Button onClick={onClick} variant='white'>Back</Button>
        <Button onClick={onClick}>Next</Button>
      </div>
    </form>
  )
}

export default DescriptionForm