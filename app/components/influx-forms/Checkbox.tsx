import Image from "next/image";
import React from "react";

import { Checkbox } from "antd";

interface Props {
  label: string;
  imagePath?: string;
}

export default function CustomCheckbox(props: Props) {
  return (
    <Checkbox className="flex w-full items-center">
      <Image
        src={props.imagePath || "/images/heroImg.png"}
        alt={props.label}
        className="mx-2 h-4 w-6 rounded-sm"
        width={24}
        height={16}
      />
      <p className="text-[16px] text-navyBlueNormal">{props.label}</p>
    </Checkbox>
  );
}
