import { deleteIcon, dot, downArrow } from '@/helpers/svgs';
import { Checkbox, Image, Menu, Popover, Slider } from 'antd';
import CustomSelectLabel from './CustomSelectLabel';
import React, { useEffect, useState } from 'react';

type Props = {
    label: string;
    itemTitle?: string;
    // imagePath?: string;
    // showMenu: boolean;
    options: Record<string, any>[];
    selectedItems: Record<string, any>[];
    setSelectedItems: React.Dispatch<React.SetStateAction<Record<string, any>[]>>;
}

export default function CheckboxList(props: Props) {
    // const [selectedItems, setSelectedItems] = useState<Record<string, any>[]>([]);
    const [rerender, setRerender] = useState(false);

    useEffect(() => { }, [rerender]);

    return (
        <div>
            <Popover content={<Menu>
                {props.options.map((option, index) => <Menu.Item key={index}>
                    <div className='flex justify-between gap-8'>
                        <CustomSelectLabel {...{ label: option.label, imagePath: option.imagePath }} />
                        <Checkbox checked={props.selectedItems.includes(option)} value={option} onChange={(e) => {
                            const checked = e.target.checked;
                            if (checked) {
                                if (!props.selectedItems.includes(option)) {
                                    props.setSelectedItems([...props.selectedItems, option]);
                                }
                            } else {
                                props.setSelectedItems(props.selectedItems.filter((item: Record<string, any>) => item !== option));
                            }
                            // console.log(props.selectedItems);
                        }} />
                    </div>
                </Menu.Item>)}
            </Menu>} title={props.itemTitle} trigger="click" placement='bottom'>
                <button className='flex items-center justify-between border rounded-lg w-full p-4 text-sm font-medium text-primary mt-4'>
                    <p className=''>{props.label}</p>
                    {/* <p className='hidden minDesktop:block'>Select top 4 Countries that best represent your audience&apos;s demographics</p> */}
                    <div>{downArrow()}</div>
                </button>
            </Popover>

            <div className='mt-4'>
                {props.selectedItems.length > 0 && <p className='text-navyBlueNormal font-medium mb-4'>Selected {props.itemTitle}</p>}
                {props.selectedItems.map((item: any, index) => {
                    return (
                        <div key={index}>
                            <div className='flex items-center justify-between mb-4'>
                                <div className='flex items-center gap-3 text-primary'>
                                    <Image src={item.imagePath} alt={item.label} width={24} preview={false} />
                                    <p>{item.label}</p>
                                    <div>{dot()}</div>
                                    <p>{item.audience}%</p>
                                </div>
                                <button onClick={() => props.setSelectedItems(props.selectedItems.filter((itms) => itms !== item))}>
                                    {deleteIcon()}
                                </button>
                            </div>
                            <Slider defaultValue={item.audience} onChange={(value) => {
                                item.audience = value;
                                setRerender(!rerender);
                            }} />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
