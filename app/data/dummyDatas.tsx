import { title } from "process"
import Finance from "../dashboard/components/Finance"
import { CampaignProps, CampaignShortcutProps, FinanceProps, TestimonialProps } from "../types"

export const CampaignShortcuts: Array<CampaignShortcutProps> = [
    { text: 'TechGuru Tech Review Series', iconPath: '/images/techGuru.png' },
    { text: 'BeautyBlend Makeup Challenge', iconPath: '/images/beautyBlend.png' },
    { text: 'Wanderlust Adventure Series', iconPath: '/images/wanderLust.png' },
    { text: 'Fitness Fusion Workout Challenge', iconPath: '/images/fitnessFusion.png' },
    { text: 'Home Harmony DIY Challenge', iconPath: '/images/homeHarmony.png' },
]

export const FinanceOverview: Array<FinanceProps> = [
    { title: 'Total Income', amount: '$62,932' },
    { title: 'Funds In Escrow', amount: '$62,231' },
    { title: 'Ave. Income Monthly', amount: '$3,542' },
]

export const Campaigns: Array<CampaignProps> = [
    {
        title: 'Social Rave 2.0',
        brand: 'Samsung',
        type: 'Product Review',
        description: 'A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.',
        budget: '$1,000 - $2,000',
        image: '/images/campaign1.png',
        posted: '2 days ago',
        bookmarked: true
    },
    {
        title: 'Social Rave 2.0',
        brand: 'Samsung',
        type: 'Product Review',
        description: 'A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.',
        budget: '$1,000 - $2,000',
        image: '/images/campaign2.png',
        posted: '2 days ago',
        bookmarked: false
    },
    {
        title: 'Social Rave 2.0',
        brand: 'Samsung',
        type: 'Product Review',
        description: 'A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.',
        budget: '$1,000 - $2,000',
        image: '/images/campaign3.png',
        posted: '2 days ago',
        bookmarked: false
    },
    {
        title: 'Social Rave 2.0',
        brand: 'Samsung',
        type: 'Product Review',
        description: 'A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.',
        budget: '$1,000 - $2,000',
        image: '/images/campaign3.png',
        posted: '2 days ago',
        bookmarked: true
    }
]

export const testimonials: Array<TestimonialProps> = [
    { 
        name: "Michael Adebayo",
        country: "Nigeria",
        rating: 4,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
    { 
        name: "Ajose Joshua",
        country: "UK",
        rating: 5,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
    { 
        name: "Juliet Okafor",
        country: "South Korea",
        rating: 3,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
    { 
        name: "Joseph Adeeyo",
        country: "Nigeria",
        rating: 4,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
    { 
        name: "Stanley",
        country: "Nigeria",
        rating: 4,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
    { 
        name: "Benny Uku",
        country: "Canada",
        rating: 4,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
    { 
        name: "Wenceslas",
        country: "Nigeria",
        rating: 4,
        review: "I have been using Micro-Influx for a while now and I must say it has been a great experience. The platform is user-friendly and the support team is always available to help. I highly recommend it."
    },
];