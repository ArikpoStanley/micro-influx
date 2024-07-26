import { chatMessageIcon, pinIcon, searchIcon } from '@/helpers/svgs'
import React from 'react'
import ConversationCard from './ConversationCard'
import { ChatList } from "react-chat-elements"
import 'react-chat-elements/dist/main.css'


const chats = [{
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
export default function ChatListComponent() {
    const chatListData = chats.map((chat, index) => ({
        id: index + 1,
        avatar: chat.image,
        alt: `${chat.campaignTitle.toLowerCase().split(' ').join('_')}_avatar`,
        title: chat.campaignTitle,
        subtitle: chat.messages[chat.messages.length - 1].message,
        date: new Date(),
        unread: 2,
    }));

    const pinnedChatList = chats
    .filter(chat => chat.pinned)
    .map((chat, index) => ({
        id: index + 1,
        avatar: chat.image,
        alt: `${chat.campaignTitle.toLowerCase().split(' ').join('_')}_avatar`,
        title: chat.campaignTitle,
        subtitle: chat.messages[chat.messages.length - 1].message,
        date: new Date(),
        unread: 2,
    }));

    return (
        <div className='border-lightGrey border-r-[1px] border-b-lightGrey rounded-tl-lg rounded-bl-lg h-full bg-white/[0.4]'>
            <div className='py-3 border-b px-4 relative items-center'>
                <div className='hidden minDesktop:block relative rounded-lg w-full pr-4'>
                    <div className='text-primary absolute left-4 top-[55%] translate-y-[-58%] z-50'>{searchIcon()}</div>
                    <input type="search" placeholder='Search...' className='bg-lightBlue py-2 pl-10 pr-3 rounded-md w-full relative placeholder:text-primary' />
                </div>
            </div>
            <div className='-ml-4'>
                <div className='flex px-4 pt-4 items-center text-primary gap-2'>
                    <div>{pinIcon()}</div>
                    <p className='text-[12px]'>Pinned</p>
                </div>
                <ChatList
                    className='chat-list'
                    id={1}
                    lazyLoadingImage=""
                    dataSource={pinnedChatList} />

                <div className='flex px-4 pb-1 mt-6 items-center text-primary gap-2'>
                    <div>{chatMessageIcon()}</div>
                    <p className='text-[12px]'>All Messages</p>
                </div>
                <ChatList
                    className='chat-list'
                    id={1}
                    lazyLoadingImage=""
                    dataSource={chatListData} />
            </div>
        </div>
    )
}
