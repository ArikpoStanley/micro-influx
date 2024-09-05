import { Select } from 'antd'
import React from 'react'

type option = {
    value: string | number,
    label: string | React.JSX.Element,
}

interface SelectProps {
    options: option[];
    label?: string;
    placeholder?: string;
    defaultValue?: any;
    // value?: string | number;
    onChange?: (value: string | number | any) => void;
}

export default function FormSelect(props: SelectProps) {
    return (
        <div>
            <label className='font-medium text-blueDarker mb-2'>{props.label}</label>
            <Select
                // value={props.value}
                defaultValue={props.defaultValue}
                onChange={props.onChange}
                placeholder={props.placeholder ?? ''}
                options={props.options}
                className='h-12 text-blueDarker w-full border-2 focus:ring-blueDarker focus:border-blueDarker placeholder-whiteDark placeholder:text-base'
            />
        </div>
    )
}
