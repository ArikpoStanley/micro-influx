import { MessageBox, MessageBoxType } from "react-chat-elements";

export type Message = {
  id: string;
  type: MessageType;
  messageOwner: MessageOwner;
  messageContent: MessageContent;
  title: string;
};

export type MessageOwner = {
  name: string;
  id: string;
};
export type MessageContent = {
  date: Date | string;
  text?: string;
  uri?: string;
};

export enum MessageType {
  file = "file",
  text = "text",
  photo = "photo",
  video = "video",
  audio = "audio",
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
  width: 250,
  height: 310,
});

export default function ChatMessage(chat: Message) {
  let customClassName = "chats";
  const isUserChat = chat.messageOwner.id === "user"; // Replace with actual logic to check if user chat or brand chat
  if (isUserChat) {
    customClassName = "user";
  }
  const chatProps = {
    ...getMessageDefaults(isUserChat),
    type: chat.type,
    text: chat.messageContent.text,
    data: {
      uri: chat.messageContent.uri ?? "",
      status: {
        click: false,
        loading: 0,
        download: false
      },
    },
    // data: 
    //   chat.type === MessageType.file || chat.type === MessageType.photo
    //     ? constructMediaMessage(chat.messageContent.uri ?? "")
    //     : undefined,
    date: chat.messageContent.date,
    notch: false,
    focus: false,
    className: `text-whiteDarker  p-4 rounded-md overflow-x-unset ${customClassName}`,
  } as MessageBoxType;

  return (
    <div className={`relative group ${customClassName}`}>
      {/* Message Box */}
      <MessageBox {...chatProps} />

      {/* <MessageBox
  position={"left"}
  type={"file"}
  title={"Esra"}
  text="Sample PDF"
  data={{
    uri: "https://www.sample-videos.com/pdf/Sample-pdf-5mb.pdf",
    status: {
      click: false,
      loading: 0,
    },
  }}
/> */}

      {/* Buttons for file type messages */}
      {chat.type === MessageType.file && (
        <div
          className="absolute lg:left-[24.8%] md:left-[34.8%] left-[65%] ipadMiniAbove:w-32 w-10 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2bg-white shadow-md rounded-md opacity-0 group-hover:opacity-100 group-hover:right-0 transition-all duration-300"
        >
          <button className="flex items-center text-[#053559] font-medium hover:text-blue-900 justify-between border-b p-2 pb-3">
            <p className="material-icons-outlined ipadMiniAbove:inline-block hidden">Export</p>
            <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 14V16C1 16.5304 1.21071 17.0391 1.58579 17.4142C1.96086 17.7893 2.46957 18 3 18H15C15.5304 18 16.0391 17.7893 16.4142 17.4142C16.7893 17.0391 17 16.5304 17 16V14M4 8L9 13M9 13L14 8M9 13V1" stroke="#053559" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>

          </button>
          <button className="flex hover:text-red-600 items-center text-[#FF2121] font-medium justify-between border-b px-2 py-1">
            <span className="material-icons-outlined  ipadMiniAbove:inline-block hidden">Delete</span>
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 18C2.45 18 1.979 17.804 1.587 17.412C1.195 17.02 0.999333 16.5493 1 16V3H0V1H5V0H11V1H16V3H15V16C15 16.55 14.804 17.021 14.412 17.413C14.02 17.805 13.5493 18.0007 13 18H3ZM13 3H3V16H13V3ZM5 14H7V5H5V14ZM9 14H11V5H9V14Z" fill="#FF2121"/>
          </svg>
          </button>
        </div>
      )}
    </div>
  );
}
