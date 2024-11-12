import { collaborateIcon, discoverIcon, profileIcon } from "@/helpers/svgs";
import {
  BrandTransactionStatusesProps,
  ButtonOptionProps,
  CampaignStatusProps,
  FAQProps,
  HowProps,
  SocialIconProps,
  WhyProps,
} from "@/types";

export const whys: Array<WhyProps> = [
  {
    title: "Diverse Network",
    description:
      "Connect with influencers across  niches, ensuring the perfect match to amplify your brand's message.",
  },
  {
    title: "Seamless Collaboration",
    description:
      "Effortlessly navigate influencer marketing with our user-friendly platform. Launch, monitor, and manage campaigns with ease, tailoring collaborations to align with your brand's objectives.",
  },
  {
    title: "Real Result",
    description:
      "Experience measurable success through authentic collaborations. Our platform focuses on delivering tangible outcomes that resonate with your brand's unique goals.",
  },
  {
    title: "Personalized Support",
    description:
      "Receive dedicated assistance from our support team. We prioritize your success, providing personalized support to ensure a smooth and rewarding journey with Micro Influx.",
  },
];

export const hows: Array<HowProps> = [
  {
    title: "Create Your Profile",
    description:
      "Sign up as a brand or influencer and craft a compelling profile that reflects your unique identity and offerings.",
    icon: profileIcon(),
  },
  {
    title: "Discover Opportunities",
    description:
      "Explore a myriad of campaigns or influencers that perfectly align with your objectives and brand identity.",
    icon: discoverIcon(),
  },
  {
    title: "Collaborate",
    description:
      "Connect, collaborate, and witness the impact of authentic partnerships.",
    icon: collaborateIcon(),
  },
];

export const GetStartedBtnOptions: ButtonOptionProps = {
  name: "Get Started",
  path: "/signup",
  type: "primary",
};

export const FAQs: Array<FAQProps> = [
  {
    question: "Requirements hurting should status chime existing users?",
    answer:
      "Team based later keep speed bandwagon too users anomalies. Bandwagon respectively want synergize do emails alarming cadence didn't. Resources dive most hurting businesses driving intersection live. Involved an closing way meeting as weaponize only ballpark ditching. Back build blue offline intersection charts today. Social procrastinating feed exploratory hiring people principles.",
  },
  {
    question: "What is Micro Influx?",
    answer:
      "Micro Influx is a platform that connects brands with influencers to create authentic and impactful collaborations.",
  },
  {
    question: "How do I get started?",
    answer:
      "Getting started on Micro Influx is easy. Simply sign up as a brand or influencer, create a profile, and start exploring opportunities.",
  },
  {
    question: "What are the benefits of using Micro Influx?",
    answer:
      "Micro Influx offers a diverse network of influencers, seamless collaboration, real results, and personalized support.",
  },
  {
    question: "How do I collaborate with influencers?",
    answer:
      "Collaborating with influencers on Micro Influx is simple. Discover opportunities, connect with influencers, and start collaborating.",
  },
  {
    question: "What type of campaigns can I create?",
    answer:
      "You can create a variety of campaigns on Micro Influx, including product reviews, sponsored posts, giveaways, and more.",
  },
  {
    question: "How can I track the performance of my campaigns?",
    answer:
      "You can track the performance of your campaigns on Micro Influx through real-time analytics and insights.",
  },
  {
    question: "What is the pricing for using Micro Influx?",
    answer:
      "Micro Influx offers flexible pricing plans for brands and influencers. Sign up to explore our pricing options.",
  },
];

export const socialIcons: Array<SocialIconProps> = [
  {
    name: "Facebook",
    imagePath: "/images/facebook.png",
    url: "https://www.facebook.com",
  },
  { name: "X", imagePath: "/images/x.png", url: "https://www.x.com" },
  {
    name: "Instagram",
    imagePath: "/images/instagram.png",
    url: "https://www.instagram.com",
  },
  {
    name: "LinkedIn",
    imagePath: "/images/linkedin.png",
    url: "https://www.linkedin.com",
  },
];

export const languages = [
  { name: "English", active: true },
  { name: "Espanol", active: false },
  { name: "Italiano", active: false },
];

export const legals = [
  { name: "Terms and Condition", path: "#" },
  { name: "Privacy Policy", path: "#" },
];

export const campaignTabNames: Array<string> = [
  "Ongoing Campaigns",
  "Submitted Applications",
  "Completed Campaigns",
  "Saved",
];
export const campaignTabNamesBrand: Array<string> = [
  // this is where tab names are gotten on the brand campaign page
  "Active Campaigns",
  "Completed Campaigns",
  "Campaigns Under Review",
  "Draft",
];

export const historyTabNames: Array<string> = [
  "All Campaigns",
  "Pending",
  "Completed",
];

export const transactionHistoryTabNames: Array<string> = [
  "All Transactions",
  "Upcoming Payments",
  "Completed Transactions",
];

export const CampaignStatuses: { [key: string]: CampaignStatusProps } = {
  ongoing: { title: "Ongoing Campaign", styles: "bg-blueLight text-primary" },
  completed: { title: "Completed", styles: "bg-blueish text-primary" },
  approved: {
    title: "Approved Campaign",
    styles: "bg-[#EAF9F8] text-[#259D92]",
  },
  rejected: {
    title: "Rejected Campaign",
    styles: "bg-[#FFEBF0] text-[#FF2121]",
  },
  submitted: { title: "Submitted Campaign", styles: "bg-blueish text-primary" },
};

export const EarningStatuses: { [key: string]: CampaignStatusProps } = {
  ongoing: { title: "Ongoing Campaign", styles: "bg-blueLight text-primary" },
  completed: { title: "Completed", styles: "bg-blueish text-primary" },
  approved: {
    title: "Processing",
    styles: "bg-[#FFEBF0] text-[#FF2121]",
  },
  rejected: {
    title: "Processing",
    styles: "bg-[#FFEBF0] text-[#FF2121]",
  },
  submitted: { title: "Processing",
    styles: "bg-[#FFEBF0] text-[#FF2121]"},
};

export const BrandTransactionStatuses: { [key: string]: BrandTransactionStatusesProps } = {
  ongoing: { title: "In Progress", styles: "bg-blueLight text-primary" },
  completed: { title: "Paid Out", styles: "bg-blueish text-primary" },
  approved: {
    title: "In Excrow",
    styles: "bg-blueish text-primary",
  },
};

export const createCampaignForms = [
  {
    number: 1,
    name: "Overview",
  },
  {
    number: 2,
    name: "Description",
  },
  {
    number: 3,
    name: "Scope",
  },
  {
    number: 4,
    name: "Deliverables",
  },
  {
    number: 5,
    name: "Target audience",
  },
];


