import CircularProgressBar from "./ProgressBars/CircularProgressBar";

export default function EditProfileSideInfo({
  percent,
  size,
}: {
  percent: number;
  size: number;
}) {
  return (
    <div className="my-1 h-max w-full">
      <div className="red flex items-center gap-6 text-base md:rounded-2xl">
        <CircularProgressBar percent={percent} size={size} />
        <div className="w-full max-w-[16.3125rem] text-primary md:w-[16.3125rem]">
          <h4 className="mb-2 w-full text-xl font-bold">Profile Information</h4>
          <p className="w-full text-[0.875rem] font-medium text-whiteDark">
            New Message: Message Content...New Message: Message
          </p>
        </div>
      </div>
    </div>
  );
}
