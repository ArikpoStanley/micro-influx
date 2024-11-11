import { Fragment, InputHTMLAttributes } from "react";

import { cn } from "@/helpers/utility";

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  labelClass?: string;
  inputClass?: string;
  hasError?: boolean;
  helperText?: string;
  width?: number | string; // Accept width as a prop
  height?: number | string; // Accept height as a prop
  placeholder?: string; // Placeholder text prop
};

function InputField({
  inputClass,
  labelClass,
  helperText,
  label,
  hasError,
  width,
  height,
  placeholder,
  ...props
}: InputFieldProps) {
  return (
    <div className="flex flex-col">
      <label
        htmlFor=""
        className={cn(
          "mb-1 text-base font-medium text-blueDarker md:mb-2",
          labelClass
        )}
      >
        {label}
      </label>
      <input
        type="text"
        {...props}
        placeholder={placeholder}
        style={{ width: width, height: height }}
        className={cn(
          "rounded-[8px] border border-whiteDark px-3 py-3 text-blueDarker placeholder-whiteDark transition focus:border-blueDarker focus:outline-none focus:ring-[0.2px] focus:ring-blueDarker",
          {
            "border-error placeholder-pinkLight focus:border-error focus:ring-[0.2px] focus:ring-error":
              hasError,
          },
          "placeholder:text-sm",
          inputClass
        )}
      />
      {!!hasError && (
        <Fragment>
          <p className="text-sm text-error">{helperText}</p>
        </Fragment>
      )}
    </div>
  );
}

export default InputField;
