import { Image } from "antd";

import { Chat } from "@/types";

type Props = {
  chat: Chat;
};

export default function ConversationCard(props: Props) {
  const { chat } = props;
  const lastMessage = chat.messages.slice(-1)[0];

  return (
    <div className="flex cursor-pointer justify-between border-b py-4 pr-4">
      <div className="flex items-center gap-2">
        <Image
          src={chat.image}
          alt={chat.campaignTitle}
          width={60}
          className=""
          preview={false}
        />
        <div>
          <p className="font-medium text-primary">{chat.campaignTitle}</p>
          <p className="text-[13px] text-[#999999]">
            {lastMessage.sender}: {lastMessage.message.slice(0, 20)}...
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-3">
        <p className="text-[10px] font-medium text-grayish">
          {chat.lastUpdated}
        </p>
        <div className="rounded-md bg-primary px-2 py-1 text-[10px] font-medium text-white">
          {chat.messages.length}
        </div>
      </div>
    </div>
  );
}
