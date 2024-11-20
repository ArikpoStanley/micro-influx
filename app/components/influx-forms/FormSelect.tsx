import React from "react";

import { Select } from "antd";

type option = {
  value: string | number;
  label: string | React.JSX.Element;
};

interface SelectProps {
  options: option[];
  label?: string;
  placeholder?: string;
  defaultValue?: any;
  // value?: string | number;
  onChange?: (value: string | number | any) => void;
  className?: string;
}

export default function FormSelect(props: SelectProps) {
  return (
    <div>
      <label className="mb-2 font-medium text-blueDarker">{props.label}</label>
      <Select
        // value={props.value}
        defaultValue={props.defaultValue}
        onChange={props.onChange}
        placeholder={props.placeholder ?? ""}
        options={props.options}
        className={`h-12 w-full border-2 text-blueDarker placeholder-whiteDark placeholder:text-base focus:border-blueDarker focus:ring-blueDarker ${
          props.className ?? ""
        }`}
      />
    </div>
  );
}
