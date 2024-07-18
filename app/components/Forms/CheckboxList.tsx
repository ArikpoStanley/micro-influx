import { downArrow } from '@/helpers/svgs';
import { Checkbox, Menu, Popover } from 'antd';
import CustomSelectLabel from './CustomSelectLabel';
import React from 'react';

type Props = {
    label: string;
    // imagePath?: string;
    // showMenu: boolean;
    options: Record<string, any>[];
    selectedItems: Record<string, any>[];
    setSelecteditems: any;
}

export default function CheckboxList(props: Props) {
    return (
        <Popover content={<Menu>
            {props.options.map((option, index) => <Menu.Item key={index}>
                <div className='flex justify-between gap-8'>
                    <CustomSelectLabel {...{ label: option.label, imagePath: option.imagePath }} />
                    <Checkbox value={option} onChange={(e) => {
                        const checked = e.target.checked;

                        if (checked) {
                            if (!props.selectedItems.includes(option)) {
                                props.setSelecteditems([...props.selectedItems, option]);
                            }
                        } else {
                            props.setSelecteditems(props.selectedItems.filter((item: Record<string, any>) => item !== option));
                        }
                        console.log(props.selectedItems);
                    }} />
                </div>
            </Menu.Item>)}
            {/* <Menu.Item>
            <div className='flex justify-between'>
                <CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />
                <Checkbox />
            </div>
        </Menu.Item> */}
        </Menu>} title={props.label} trigger="click" placement='bottom'>
            <button className='flex items-center justify-between border rounded-lg w-full p-4 text-sm font-medium text-primary mt-4'>
                <p className=''>{props.label}</p>
                {/* <p className='hidden minDesktop:block'>Select top 4 Countries that best represent your audience&apos;s demographics</p> */}
                <div>{downArrow()}</div>
            </button>
        </Popover>
        // <div>
        //     <button className='flex items-center justify-between border rounded-lg w-full p-4 text-sm font-medium text-primary mt-4'>
        //         <p className=''>Select Audience&apos;s Demographics</p>
        //         {/* <p className='hidden minDesktop:block'>Select top 4 Countries that best represent your audience&apos;s demographics</p> */}
        //         <div>{downArrow()}</div>
        //     </button>
        //     {menu}
        // </div>
    )
}


const menu = (
    <Menu>
        {<Menu.Item>
            <div className='flex justify-between'>
                <CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />
                <Checkbox />
            </div>
        </Menu.Item>}
        {/* <Menu.Item>
            <div className='flex justify-between'>
                <CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />
                <Checkbox />
            </div>
        </Menu.Item> */}
    </Menu>
);