import React from "react";

import { ButtonOptionProps } from "@/types";

export default function BigBtn({ options }: { options: ButtonOptionProps }) {
  return (
    <a
      href={options.path}
      className={`bg-${options.type} flex w-[212px] justify-center rounded-full px-10 py-4 text-lg font-medium text-white`}
    >
      {options.name}
    </a>
  );
}
