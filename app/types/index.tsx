import { getImageProps } from 'next/image';

export interface SideButtonProps {
    name: string;
    icon: JSX.Element;
    active: boolean;
    path: string;
}

export interface CampaignShortcutProps {
    text: string;
    iconPath: string;
}

export interface FinanceProps {
    title: string;
    amount: string;
}

export type ViewOptions = 'grid' | 'list';

export type ViewStoreType = {
    view: ViewOptions;
    setView: (value: string) => void;
};

export interface CampaignProps {
    title: string;
    brand: string;
    type: string;
    description: string;
    budget: string;
    image: string;
    posted: string;
    bookmarked: boolean;
}
