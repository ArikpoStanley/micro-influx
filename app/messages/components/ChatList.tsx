import { chatMessageIcon, pinIcon, searchIcon } from '@/helpers/svgs'
import React from 'react'
import ConversationCard from './ConversationCard'
import { ChatList } from "react-chat-elements"
import 'react-chat-elements/dist/main.css'
import { chats } from '@/data/dummyDatas'

type Props = {
    activeChat: any,
    setActiveChat: any,
}


export default function ChatListComponent(props: Props) {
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
        <div className='border-lightGrey border-r rounded-tl-lg rounded-bl-lg h-full bg-white'>
            <div className='py-5 border-b px-4 relative items-center'>
                <div className='hidden minDesktop:block relative rounded-lg w-full'>
                    <div className='text-primary absolute left-4 top-[55%] translate-y-[-58%] z-50'>{searchIcon()}</div>
                    <input type="search" placeholder='Search...' className='bg-lightBlue py-2 pl-10 pr-3 rounded-md w-full relative placeholder:text-primary' />
                </div>
            </div>
            <div className='max-h-[70vh] overflow-y-auto chat'>
                <div className='flex px-4 pt-4 items-center text-primary gap-2'>
                    <div>{pinIcon()}</div>
                    <p className='text-[12px]'>Pinned</p>
                </div>
                <ChatList
                    className='chat-list'
                    id={1}
                    lazyLoadingImage=""
                    dataSource={pinnedChatList}
                    onClick={(chat) => props.setActiveChat(chat)}
                />

                <div className='flex px-4 pb-1 mt-6 items-center text-primary gap-2'>
                    <div>{chatMessageIcon()}</div>
                    <p className='text-[12px]'>All Messages</p>
                </div>
                <ChatList
                    className='chat-list'
                    id={1}
                    lazyLoadingImage=""
                    dataSource={chatListData}
                    onClick={(chat) => props.setActiveChat(chat)}
                />
            </div>
        </div>
    )
}
