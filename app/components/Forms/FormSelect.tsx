import { Select } from 'antd'
import React from 'react'

type option = {
    value: string | number,
    label: string | React.JSX.Element,
}

interface SelectProps {
    options: option[];
    label: string;
    placeholder?: string;
    defaultValue?: any;
    // value?: string | number;
    onChange?: (value: string | number | any) => void;
}

export default function FormSelect(props: SelectProps) {
    return (
        <div>
            <p className='font-medium text-primary mb-2'>{props.label}</p>
            {/* <Select className='h-[50px] border-primary w-full' name={props.name} placeholder={props.placeholder} /> */}
            <Select
                // value={props.value}
                defaultValue={props.defaultValue}
                // style={{ borderColor: "#053559 !important"}}
                onChange={props.onChange}
                placeholder={props.placeholder ?? ''}
                options={props.options}
                className='h-[50px] border-primary text-primary w-full'
            />
        </div>
    )
}
