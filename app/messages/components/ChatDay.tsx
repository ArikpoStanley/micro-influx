import { formatDate } from "@/helpers/dates";

interface DayProps {
  day: number | Date;
}

export default function ChatDay({ day }: DayProps) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-around">
        <div className="flex items-center">
          <div className="border-t-[0.5px] border-whiteDark w-[80px]"></div>
          <p className="mx-4 text-xs font-medium leading-5 text-whiteDark">
            {formatDate(day)}
          </p>
          <div className="border-t-[0.5px] border-whiteDark w-[80px]"></div>
        </div>
      </div>
    </div>
  );
}
