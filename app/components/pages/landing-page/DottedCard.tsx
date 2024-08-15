import React from 'react'
import ColoredDot, { GreenOrBlue } from './ColoredDot'
import { motion } from 'framer-motion'
import { cn } from '@/helpers/utility'
export type CardDotPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right"
type DottedCardProps = {
  dotPosition?: CardDotPosition,
  dotColor?: GreenOrBlue,
  dotSize?: number,
  children: React.ReactNode,
  customClassName?: string,
}
const DottedCard = ({ dotPosition = 'top-left', dotColor = 'green', dotSize = 15, children, customClassName = '', ...rest }: DottedCardProps) => {
  let dotPositionStyle: { top?: string, left?: string, bottom?: string, right?: string } = {}
  switch (dotPosition) {
    case 'top-left':
      dotPositionStyle = { top: '-10px', left: '-10px' }
      break;
    case 'top-right':
      dotPositionStyle = { top: '-10px', right: '-10px' }
      break;
    case 'bottom-left':
      dotPositionStyle = { bottom: '-10px', left: '-10px' }
      break;
    case 'bottom-right':
      dotPositionStyle = { bottom: '-10px', right: '-10px' }
      break;
    default:
      dotPositionStyle = { top: '-10px', left: '-10px' }
      break;
  }

  const influencerVariants = {
    visible: (i: number) => ( { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeInOut', delay: i * 0.3 } }),
    hidden: { opacity: 0, x: -10 },
  }
  return (
    <div className={cn('bg-[#65E4F51A] flex flex-col p-3 relative text-primary font-sf gap-2 rounded', customClassName)} {...rest}>
      {children}
      <div className={`dot absolute ${dotPosition}`} style={dotPositionStyle}>
        <ColoredDot color={dotColor} size={dotSize} />
      </div>
    </div>
  )
}

export default DottedCard
