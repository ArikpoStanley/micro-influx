import Finance from "../dashboard/components/Finance"
import { CampaignShortcutProps, FinanceProps } from "../types"

export const CampaignShortcuts: Array<CampaignShortcutProps> = [
    {text: 'TechGuru Tech Review Series', iconPath: '/images/techGuru.png'},
    {text: 'BeautyBlend Makeup Challenge', iconPath: '/images/beautyBlend.png'},
    {text: 'Wanderlust Adventure Series', iconPath: '/images/wanderLust.png'},
    {text: 'Fitness Fusion Workout Challenge', iconPath: '/images/fitnessFusion.png'},
    {text: 'Home Harmony DIY Challenge', iconPath: '/images/homeHarmony.png'},
]

export const FinanceOverview: Array<FinanceProps> = [
    {title: 'Total Income', amount: '$62,932'},
    {title: 'Funds In Escrow', amount: '$62,231'},
    {title: 'Ave. Income Monthly', amount: '$3,542'}, 
]