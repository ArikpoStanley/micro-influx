import { YoutubeIconColored } from '@/helpers/svgs'
import { cn } from '@/helpers/utility'
import React from 'react'
import { motion } from 'framer-motion'

const StatsCard = ({customClassName, children, count}: {customClassName?: string, children: React.ReactNode, count: number}) => {
  const statsVariants = {
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.3, delay: i * 0.3 } }),
    hidden: (i: number) => ({ opacity: 0, y: i == 1 ? 10: -10 }),
  }

  return (
    <motion.div custom={count} animate="visible" variants={statsVariants} initial="hidden" className={cn('flex gap-3 py-1 px-2 backdrop-blur-[2px] bg-opacity-35  bg-[#e6e6e6] w-fit rounded-md items-center', customClassName)}>
      <div className="info flex gap-2 items-center">
        <div className="w-5 h-5">
        {children}
        </div>
        <div className="content flex-col text-[10px]">
          <p> Views</p>
          <p className="text-blueNormal">(+40m)</p>
        </div>
      </div>
      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.4441 9.16394C14.2672 9.16394 14.0977 9.0937 13.9726 8.96868C13.8476 8.84365 13.7774 8.67408 13.7774 8.49727V6.77061L9.58405 10.9706C9.52208 11.0331 9.44834 11.0827 9.3671 11.1165C9.28586 11.1504 9.19873 11.1678 9.11072 11.1678C9.02271 11.1678 8.93557 11.1504 8.85433 11.1165C8.7731 11.0827 8.69936 11.0331 8.63739 10.9706L6.44405 8.77061L2.91739 12.3039C2.79185 12.4295 2.62159 12.5 2.44405 12.5C2.26652 12.5 2.09626 12.4295 1.97072 12.3039C1.84518 12.1784 1.77466 12.0081 1.77466 11.8306C1.77466 11.6531 1.84518 11.4828 1.97072 11.3573L5.97072 7.35727C6.03269 7.29479 6.10643 7.24519 6.18767 7.21135C6.26891 7.1775 6.35604 7.16007 6.44405 7.16007C6.53206 7.16007 6.6192 7.1775 6.70044 7.21135C6.78168 7.24519 6.85541 7.29479 6.91739 7.35727L9.11072 9.55727L12.8374 5.83061H11.1107C10.9339 5.83061 10.7643 5.76037 10.6393 5.63535C10.5143 5.51032 10.4441 5.34075 10.4441 5.16394C10.4441 4.98713 10.5143 4.81756 10.6393 4.69254C10.7643 4.56751 10.9339 4.49727 11.1107 4.49727H14.4441C14.5312 4.49833 14.6172 4.51645 14.6974 4.55061C14.8603 4.61826 14.9897 4.74771 15.0574 4.91061C15.0915 4.99076 15.1097 5.07682 15.1107 5.16394V8.49727C15.1107 8.67408 15.0405 8.84365 14.9155 8.96868C14.7904 9.0937 14.6209 9.16394 14.4441 9.16394Z" fill="#0EB200" />
      </svg>
    </motion.div>
  )
}

export default StatsCard
