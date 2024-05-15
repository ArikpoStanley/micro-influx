import { collaborateIcon, discoverIcon, profileIcon } from "@/helpers/svgs";
import { ButtonOptionProps, HowProps, WhyProps } from "@/types";

export const SidebarPages: Array<string> = [
    '/dashboard',
    '/campaigns',
    '/messages',
    '/earning-history',
    '/settings',
  ] // Pages that should have a sidebar

  export const whys: Array<WhyProps> = [
    {
      title: 'Diverse Network',
      description: "Connect with influencers across diverse niches, ensuring the perfect match to amplify your brand's message."
    },
    {
      title: 'Seamless Collaboration',
      description: "Effortlessly navigate influencer marketing with our user-friendly platform. Launch, monitor, and manage campaigns with ease, tailoring collaborations to align with your brand's objectives."
    },
    {
      title: 'Real Result',
      description: "Experience measurable success through authentic collaborations. Our platform focuses on delivering tangible outcomes that resonate with your brand's unique goals."
    },
    {
      title: 'Personalized Support',
      description: "Receive dedicated assistance from our support team. We prioritize your success, providing personalized support to ensure a smooth and rewarding journey with Micro Influx."
    },
  ]; 

  export const hows: Array<HowProps> = [
    {
      title: 'Create Your Profile',
      description: 'Sign up as a brand or influencer and craft a compelling profile that reflects your unique identity and offerings.',
      icon: profileIcon()
    },
    {
      title: 'Discover Opportunities',
      description: 'Explore a myriad of campaigns or influencers that perfectly align with your objectives and brand identity.',
      icon: discoverIcon()
    },
    {
      title: 'Collaborate',
      description: 'Connect, collaborate, and witness the impact of authentic partnerships.',
      icon: collaborateIcon()
    }
  ];

  export const GetStartedBtnOptions: ButtonOptionProps = {
    name: 'Get Started',
    path: '/signup',
    type: 'primary'
  };