import Image from "next/image";
import React from "react";

interface Props {
  label: string;
  imagePath?: string;
}

export default function CustomSelectLabel(props: Props) {
  return (
    <div className="flex items-center">
      <Image
        src={props.imagePath || "/images/heroImg.png"}
        alt={props.label}
        className="mx-2 h-4 w-6 rounded-sm"
        width={24}
        height={16}
      />
      <p className="text-[16px] text-navyBlueNormal">{props.label}</p>
    </div>
  );
}
