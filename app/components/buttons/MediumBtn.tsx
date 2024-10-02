import React from "react";

import { ButtonOptionProps } from "@/types";

export default function MediumBtn({ options }: { options: ButtonOptionProps }) {
  return (
    <a
      href={options.path}
      className={`bg-${options.type} flex w-[212px] justify-center rounded-full py-3 text-white`}
    >
      {options.icon && <div>{options.icon}</div>}
      <p>{options.name}</p>
    </a>
  );
}
