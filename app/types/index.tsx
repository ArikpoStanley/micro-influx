export interface SideButtonProps {
  name: string;
  icon: JSX.Element;
  active: boolean;
  path: string;
  hasVariant?: boolean;
}

export interface CampaignShortcutProps {
  text: string;
  iconPath: string;
}

export interface FinanceProps {
  title: string;
  amount: string;
}

export interface CampaignProps {
  id: number;
  title: string;
  brand: string;
  type: string;
  description: string;
  budget: string;
  image: string;
  posted: string;
  bookmarked: boolean;
  date: string;
  status: string;
  fee: string;
  revenue: string;
}

export interface HistoryCampaignProps {
  id: number;
  title: string;
  brand: string;
  type: string;
  description: string;
  budget: string;
  image: string;
  posted: string;
  bookmarked: boolean;
  date: string;
  status: string;
  fee: string;
  revenue: string;
}

export interface HistoryProps {
  id: number;
  title: string;
  brand: string;
  type: string;
  description: string;
  budget: string;
  image: string;
  posted: string;
  bookmarked: boolean;
  date: string;
  status: string;
  fee: string;
  revenue: string;
}

export interface LinkProps {
  name: string;
  path: string;
  active: boolean;
}

export interface ButtonOptionProps {
  name: string;
  path: string;
  type: "primary" | "secondary" | "outline";
  icon?: JSX.Element;
}

export interface WhyProps {
  title: string;
  description: string;
}

export interface HowProps {
  title: string;
  description: string;
  icon: JSX.Element;
}

export interface TestimonialProps {
  name: string;
  country: string;
  rating: number;
  review: string;
}

export interface FAQProps {
  question: string;
  answer: string;
}

export interface SocialIconProps {
  name: string;
  url: string;
  imagePath: string;
}

export interface TableHeaderProps {
  title: string;
  key: string;
}

export interface CampaignTabDataProps {
  headers: Array<TableHeaderProps>;
  data: CampaignProps[];
}

export interface CampaignStatusProps {
  title: string;
  styles: string;
}

export interface BrandTransactionStatusesProps {
  title: string;
  styles: string;
}

export type Message = {
  sender: string;
  message: string;
};

export type Chat = {
  campaignTitle: string;
  image: string;
  lastUpdated: string;
  messages: Message[];
};

export type ImageSizes = {
  [key: string]: {
    width: number;
    height: number;
  };
  default: {
    width: number;
    height: number;
  };
};
