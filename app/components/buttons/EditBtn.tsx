import { ButtonOptionProps } from "@/types";

export default function EditBtn({ options }: { options: ButtonOptionProps }) {
  return (
    <a
      href={options.path}
      className="flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-[13px] text-white minDesktop:text-base"
    >
      <div>{options.icon}</div>
      <p>Edit Profile</p>
    </a>
  );
}
