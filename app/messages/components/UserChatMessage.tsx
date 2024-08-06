interface UserMessageProps {
    userMessageData: {
      message: string;
      day: number | Date;
    };
  }
  
  export default function UserChatMessage({ userMessageData }: UserMessageProps) {
    // Convert day to a time string in the format '09:45 AM'
    const formattedTime =
      userMessageData.day instanceof Date
        ? userMessageData.day.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        : new Date(userMessageData.day).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });
  
    return (
      <div className="pt-4 self-end">
        <div className="relative w-[387px] max-w-full rounded-lg bg-[#FFFFFF] p-4">
          <p className="font-medium text-xs leading-5 text-blueDarker mb-6">{userMessageData.message}</p>
          
          <div className="absolute bottom-2 right-2 flex items-center gap-2 text-blueDarker">
            <div className="font-medium text-[#181818] text-[10px] leading-4">{formattedTime}</div>
            <svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.53125 4.53125L2.71875 6.71875M5.78125 3.21875L7.96875 1.03125M4.03125 4.53125L6.21875 6.71875L11.4688 1.03125"
                stroke="#0A7ACB"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }
  