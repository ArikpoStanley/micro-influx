import Image from "next/image";

import { MessageBox, MessageBoxType } from "react-chat-elements";

export type Message = {
  id: string;
  type: MessageType;
  messageOwner: MessageOwner;
  messageContent: MessageContent;
};

export type MessageOwner = {
  name: string;
  id: string;
};
export type MessageContent = {
  date: Date | string;
  text: string;
  uri?: string;
};

export enum MessageType {
  file = "file",
  text = "text",
  photo = "photo",
}

const getMessageDefaults = (isUser: boolean) => ({
  position: isUser ? "right" : "left",
  date: new Date(),
  status: "read",
  notch: false,
  focus: false,
  titleColor: "",
  forwarded: false,
  replyButton: false,
  removeButton: false,
  retracted: false,
});
const constructMediaMessage = (uri: string) => ({
  uri,
  status: { click: true, loading: 0, download: true },
  width: 500,
  height: 500,
});
export default function ChatMessage(chat: Message) {
  let customClassName = "chats";
  const isUserChat = chat.messageOwner.id === "user"; // replace with actual logic to check if user chat or brand chat
  if (isUserChat) {
    customClassName = "user";
  }
  const chatProps = {
    ...getMessageDefaults(isUserChat),
    type: chat.type,
    title: chat.messageOwner.name,
    text: chat.type === MessageType.text ? chat.messageContent.text : "",
    data:
      chat.type === MessageType.file || chat.type === MessageType.photo
        ? constructMediaMessage(chat.messageContent.uri ?? "")
        : undefined,
    date: chat.messageContent.date,
    notch: false,
    focus: false,
    className: `text-whiteDarker p-4 rounded-md overflow-x-unset ${customClassName}`,
  } as MessageBoxType;
  return <MessageBox {...chatProps} />;
}
