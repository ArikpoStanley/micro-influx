import { Button } from '@/components/Button'
import React from 'react'


export default function Chat() {
  return (
    <div className='px-6'>
        <div className='py-5 border-b -mx-7 px-6'>
            Chat Header
            <Button
                label="Submit Report"
                type="fill"
                onClick={() => console.log("Button clicked!")}
              />
        </div>
    </div>
  )
}
