import { Chat } from "@/types"
import { Image } from "antd"

type Props = {
    chat: Chat,
}

export default function ConversationCard(props: Props) {
    const { chat } = props;
    const lastMessage = chat.messages.slice(-1)[0];

  return (
    <div className="cursor-pointer py-4 border-b flex justify-between pr-4">
        <div className="flex items-center gap-2">
            <Image src={chat.image} alt={chat.campaignTitle} width={60} className="" preview={false} />
            <div>
                <p className="text-primary font-medium">{chat.campaignTitle}</p>
                <p className="text-[#999999] text-[13px]">{lastMessage.sender}: {lastMessage.message.slice(0, 20)}...</p>
            </div>
        </div>
        <div className="flex flex-col items-end gap-3">
            <p className="text-[10px] text-grayish font-medium">{chat.lastUpdated}</p>
            <div className="text-[10px] bg-primary rounded-md text-white font-medium px-2 py-1">{chat.messages.length}</div>
        </div>
    </div>
  )
}
