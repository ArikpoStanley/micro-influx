import { downArrow } from '@/helpers/svgs';
import { Checkbox, Image, Menu } from 'antd';
import CustomSelectLabel from './CustomSelectLabel';

type Props = {
    label: string;
    imagePath?: string;
    showMenu: boolean;
    options: Record<string, string>[];
}

export default function CheckboxList() {
    return (
        <div>
            <button className='flex items-center justify-between border rounded-lg w-full p-4 text-sm font-medium text-primary mt-4'>
                <p className=''>Select Audience&apos;s Demographics</p>
                {/* <p className='hidden minDesktop:block'>Select top 4 Countries that best represent your audience&apos;s demographics</p> */}
                <div>{downArrow()}</div>
            </button>
            {menu}
        </div>
    )
}


const menu = (
    <Menu>
        <Menu.Item>
            <div className='flex justify-between'>
                <CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />
                <Checkbox />
            </div>
        </Menu.Item>
        <Menu.Item>
            <div className='flex justify-between'>
                <CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />
                <Checkbox />
            </div>
        </Menu.Item>
    </Menu>
);