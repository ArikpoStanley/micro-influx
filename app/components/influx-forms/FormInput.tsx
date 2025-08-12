import React from "react";

import { Input } from "antd";

interface InputProps {
  name: string;
  value: string | number;
  placeholder?: string;
  label?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function FormInput(props: InputProps) {
  return (
    <div>
      <p className="mb-2 font-medium text-primary">{props.label}</p>
      <Input
        onChange={props.onChange}
        value={props.value}
        className="h-[3.125rem] w-full border border-primary"
        name={props.name}
        placeholder={props.placeholder}
      />
    </div>
  );
}
