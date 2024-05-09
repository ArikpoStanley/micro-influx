import { getImageProps } from 'next/image';

export interface SideButtonProps {
    name: string;
    icon: JSX.Element;
    active: boolean;
}

export interface CampaignShortcutProps {
    text: string;
    iconPath: string;
}

export interface FinanceProps {
    title: string;
    amount: string;
}

export type DisplayOptions = 'grid' | 'tiles';