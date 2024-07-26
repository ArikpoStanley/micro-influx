import Image from "next/image";

interface ChatMessageProps {
  chatData: {
    message?: string;
  };
}

export default function ChatMessage({ chatData }: ChatMessageProps) {
  return (
    <div className="pt-4 self-start">
      <div className="w-[387px] max-w-full rounded-lg bg-blueLight flex items-center justify-center p-4">
        <p className="w-full font-medium text-xs leading-5 text-blueDarker">{chatData.message}</p>
      </div>
    </div>
  );
}
