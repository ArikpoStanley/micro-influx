import { SearchBar2 } from '@/components/SearchBar'
import { searchIcon } from '@/helpers/svgs'
import React from 'react'
import ConversationCard from './ConversationCard'

const chats = [{
    campaignTitle: "Getting to Mars",
    image: '/images/campaign1.png',
    lastUpdated: '2 hours ago',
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
]
export default function ChatList() {
    return (
        <div className='border-lightGrey border-r-[1px] border-b-lightGrey rounded-tl-lg rounded-bl-lg h-full bg-white/[0.4]'>
            <div className='py-3 border-b px-4 relative items-center'>
                <div className='hidden minDesktop:block relative rounded-lg w-full pr-4'>
                    <div className='text-primary absolute left-4 top-[55%] translate-y-[-58%] z-50'>{searchIcon()}</div>
                    <input type="search" placeholder='Search...' className='bg-lightBlue py-2 pl-10 pr-3 rounded-md w-full relative placeholder:text-primary' />
                </div>
            </div>
            <div>
                {chats.map((chat, index) => <ConversationCard key={index} { ...{chat} } />)}
            </div>
        </div>
    )
}
