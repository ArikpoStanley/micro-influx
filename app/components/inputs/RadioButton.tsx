import React from "react";

import { cn } from "@/helpers/utility";

type RadioButtonType = {
  id?: string;
  name: string;
  label?: string;
  value?: string;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

const RadioButton = ({
  id,
  name,
  label,
  value,
  checked,
  onChange,
  className,
}: RadioButtonType) => {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className={cn(
          "size-6 cursor-pointer appearance-none rounded-full border-2 border-whiteDarker transition-all duration-200 ease-in checked:border-[8px] checked:border-blueDarker",
          className
        )}
      />
      {label && (
        <label htmlFor={id} className="text-sm text-gray-700">
          {label}
        </label>
      )}
    </div>
  );
};

export default RadioButton;
