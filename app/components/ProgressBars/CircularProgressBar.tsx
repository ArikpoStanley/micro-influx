import { Progress } from 'antd'
import React from 'react'

export default function CircularProgressBar({percent}: {percent: number}) {
  return (
     <Progress strokeColor='#053559' type='circle' percent={percent} className='text-primary font-bold' />
  )
}
