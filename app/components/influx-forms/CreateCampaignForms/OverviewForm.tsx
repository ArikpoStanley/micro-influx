import { Button } from '@/components/buttons'
import { InputField } from '@/components/inputs'
import { Heading } from '@/components/texts'
import React from 'react'

function OverviewForm() {
  return (
    <form className='text-whiteDarker'>
      <div className=''>
        <p className='text-whiteDark font-medium'> Overview</p>
        <Heading className='font-medium py-2'>Let’s Start with a strong title and campaign type.</Heading>
        <p className='text-base font-normal'>This helps your job post stand out to the right candidates. it’s the first thing they’ll see, so make it count!</p>
      </div>

      <div className='flex flex-col gap-4 mt-6 mb-10'>
        <InputField label='Campaign Title*' placeholder='Enter your campaign title here' />
        {/* <SelectField label='Campaign Type*' placeholder='Select your campaign type'/> */}
      </div>

      <Button>Next</Button>
    </form>
  )
}

export default OverviewForm