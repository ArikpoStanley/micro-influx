import React, { Fragment, InputHTMLAttributes } from 'react';
import { cn } from '@/helpers/utility';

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
    <div className="flex flex-col gap-2">
      <label htmlFor="" className={cn('text-blueDarker font-medium text-base', labelClass)}>
        {label}
      </label>
      <input
        type="text"
        {...props}
        placeholder={placeholder} // Placeholder prop
        style={{ width: width, height: height }} // Set width and height dynamically
        className={cn(
          'rounded-[8px] px-3 py-3 border focus:outline-none focus:ring-[0.2px] transition border-whiteDark focus:ring-blueDarker focus:border-blueDarker text-blueDarker',
          {
            'border-error placeholder-pinkLight focus:border-error focus:ring-[0.2px] focus:ring-error': hasError,
          },
          inputClass
        )}
      />
      {!!hasError && (
        <Fragment>
          <p className="text-error text-sm">{helperText}</p>
        </Fragment>
      )}
    </div>
  );
}

export default InputField;
