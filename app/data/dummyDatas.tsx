import { title } from "process"
import Finance from "@/(influx)/dashboard/components/Finance"
import { CampaignProps, CampaignShortcutProps, CampaignTabDataProps, FinanceProps, TestimonialProps } from "../types"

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
        "id": 1,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 2,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 3,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 4,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 5,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 6,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 7,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 8,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Completed",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 9,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Ongoing",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 10,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Ongoing",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 11,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Ongoing",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 12,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Ongoing",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 13,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Ongoing",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 14,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Ongoing",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 15,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 16,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 17,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 18,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 19,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 20,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 21,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 22,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Approved",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 23,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 24,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 25,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 26,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 27,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 28,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 30,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 31,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Rejected",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 32,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 33,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 34,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 35,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 36,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign1.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 37,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign2.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 38,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": false,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    },
    {
        "id": 39,
        "title": "Social Rave 2.0",
        "brand": "Samsung",
        "type": "Product Review",
        "description": "A rhoncus pulvinar neque vitae quam id ut est varius. Ac sed enim lectus consequat ut. Commodo condimentum accumsan pharetra feugiat feugiat. Malesuada eleifend pellentesque sed mauris ultrices dolor morbi.",
        "budget": "$1,000 - $2,000",
        "image": "/images/campaign3.png",
        "posted": "2 days ago",
        "bookmarked": true,
        "date": "Feb 25, 2024",
        "status": "Submitted",
        "fee": "$2000",
        "revenue": "2500 EUR"
    }
]

export const testimonials: Array<TestimonialProps> = [
    {
        name: "Michael Adebayo",
        country: "Nigeria",
        rating: 4,
        review: "Influencers, showcase your unique style and achievements with personalized profiles that highlight your reach, engage."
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

export const campaignTabsData: { [key: string]: CampaignTabDataProps } = {
    "Ongoing Campaigns": {
        headers: [{ title: "Name", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Campaign Fee", key: 'fee' }],
        data: Campaigns.filter(campaign => campaign.status === 'Ongoing')
    },
    "Submitted Applications": {
        headers: [{ title: "Name", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Campaign Fee", key: 'fee' }],
        data: Campaigns.filter(campaign => ['Submitted', 'Approved', 'Rejected'].includes(campaign.status))
    },
    "Completed Campaigns": {
        headers: [{ title: "Name", key: title }, { title: "Date Completed", key: 'date' }, { title: "Status", key: 'status' }, { title: "Revenue", key: 'revenue' }],
        data: Campaigns.filter(campaign => campaign.status === 'Completed')
    },
    "Saved": {
        headers: [],
        data: Campaigns.slice(0, 10),
    },
}


export const historyTabsData: { [key: string]: CampaignTabDataProps } = {
    "All Campaigns": {
        headers: [{ title: "Campaign Title", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Amount", key: 'fee' }],
        data: Campaigns.filter(campaign => campaign.status === 'Completed')
    },
    "Pending": {
        headers: [{ title: "Campaign Title", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Amount", key: 'fee' }],
        data: Campaigns.filter(campaign => ['Submitted', 'Approved', 'Rejected'].includes(campaign.status))
    },
    "Completed": {
        headers: [{ title: "Campaign Title", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Amount", key: 'revenue' }],
        data: Campaigns.filter(campaign => campaign.status === 'Completed')
    },
   
}




export const transactionHistoryTabsData: { [key: string]: CampaignTabDataProps } = {
    "All Transactions": {
        headers: [{ title: "Campaign Title", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Amount", key: 'fee' }],
        data: Campaigns.filter(campaign => campaign.status === 'Completed')
    },
    "Upcoming Payments": {
        headers: [{ title: "Campaign Title", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Amount", key: 'fee' }],
        data: Campaigns.filter(campaign => ['Submitted', 'Approved', 'Rejected'].includes(campaign.status))
    },
    "Completed Transactions": {
        headers: [{ title: "Campaign Title", key: title }, { title: "Date", key: 'date' }, { title: "Status", key: 'status' }, { title: "Amount", key: 'revenue' }],
        data: Campaigns.filter(campaign => campaign.status === 'Completed')
    },
   
}

export const chats = [{
    campaignTitle: "Getting to Mars",
    image: '/images/campaign1.png',
    lastUpdated: '2 hours ago',
    pinned: true,
    messages: [
        {
            sender: 'Elon Musk',
            message: 'Yo Mike, I need Star Ship ready to fly 10,000 humans to Mars by December'
        },
        {
            sender: 'You',
            message: 'Sure thing Elon, the super boosters are ready. We can begin test launches in 2 weeks.'
        }
    ]
},
{
    campaignTitle: "Exploring the Deep Sea",
    image: '/images/campaign2.png',
    lastUpdated: '1 day ago',
    messages: [
        {
            sender: 'Jacques Cousteau',
            message: 'Hey there, we need a new underwater exploration vehicle ASAP'
        },
        {
            sender: 'You',
            message: 'Noted, Jacques. I will start working on the design and specifications right away.'
        }
    ]
},
{
    campaignTitle: "Discover Ancient Ruins",
    image: '/images/campaign3.png',
    lastUpdated: '3 days ago',
    messages: [
        {
            sender: 'Indiana Jones',
            message: 'Mike, we have found a hidden temple in the jungle. We need your expertise to explore it.'
        },
        {
            sender: 'You',
            message: "I'm on my way, Indiana. Let's uncover the secrets of the ancient ruins together."
        }
    ]
},
{
    campaignTitle: "Build a Lunar Base",
    image: '/images/campaign1.png',
    lastUpdated: '5 days ago',
    pinned: true,
    messages: [
        {
            sender: 'You',
            message: 'Hey team, I have an exciting idea. Let\'s start planning to build a lunar base!'
        },
        {
            sender: 'Aldrin',
            message: 'That sounds amazing! Count me in. Let\'s make it happen.'
        }
    ]
},
{
    campaignTitle: "Save the Whales",
    image: '/images/campaign2.png',
    lastUpdated: '1 week ago',
    messages: [
        {
            sender: 'Greenpeace',
            message: 'Mike, we need your help to save the whales from extinction.'
        },
        {
            sender: 'You',
            message: 'Absolutely, Greenpeace. Let\'s come up with a plan to protect these majestic creatures.'
        }
    ]
},
{
    campaignTitle: "Mission to Europa",
    image: '/images/campaign3.png',
    lastUpdated: '2 weeks ago',
    messages: [
        {
            sender: 'NASA',
            message: 'Mike, we are planning a mission to Europa. Are you in?'
        },
        {
            sender: 'You',
            message: 'I am definitely in! Let\'s explore the icy oceans of Europa together.'
        }
    ]
},
{
    campaignTitle: "Solve Climate Change",
    image: '/images/campaign1.png',
    lastUpdated: '1 month ago',
    messages: [
        {
            sender: 'Greta Thunberg',
            message: 'Mike, we need your help to solve climate change.'
        },
        {
            sender: 'You',
            message: 'I am with you, Greta. Let\'s come up with innovative solutions to save our planet.'
        }
    ]
},
{
    campaignTitle: "Search for Alien Life",
    image: '/images/campaign2.png',
    lastUpdated: '2 months ago',
    messages: [
        {
            sender: 'Stephen Hawking',
            message: 'Mike, we need your expertise to search for alien life.'
        },
        {
            sender: 'You',
            message: 'I am ready for the challenge, Stephen. Let\'s search the cosmos for signs of life.'
        }
    ]
},
{
    campaignTitle: "Endangered Species",
    image: '/images/campaign3.png',
    lastUpdated: '3 months ago',
    messages: [
        {
            sender: 'WWF',
            message: 'Mike, we need your help to protect endangered species.'
        },
        {
            sender: 'You',
            message: 'I am on it, WWF. Let\'s work together to save the planet\'s biodiversity.'
        }
    ]
},]