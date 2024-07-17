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
}

export default function FormSelect(props: SelectProps) {
    return (
        <div>
            <p className='font-medium text-primary mb-2'>{props.label}</p>
            {/* <Select className='h-[50px] border-primary w-full' name={props.name} placeholder={props.placeholder} /> */}
            <Select
                defaultValue={props.options[0].value}
                style={{ borderColor: "#053559 !important"}}
                //   onChange={handleChange}
                placeholder={props.placeholder ?? ''}
                options={props.options}
                className='h-[50px] border-primary text-primary w-full'
            />
        </div>
    )
}
