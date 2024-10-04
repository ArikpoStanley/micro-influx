"use client";


import { Button } from '@/components/buttons';
import ActiveCampaignsTable from '@/components/Tables/brand-campaign-tables/active-campaigns-table';
import CampaignDraftTable from '@/components/Tables/brand-campaign-tables/campaign-draft-table';
import CampaignsUnderReviewTable from '@/components/Tables/brand-campaign-tables/campaign-under-review-table';
import CompletedCampaignsTable from '@/components/Tables/brand-campaign-tables/completed-campaigns-table';
import { Tabs } from 'antd';
import { useState } from 'react';
import { FaPlus } from "react-icons/fa6";
import CampaignsHeader from "../components/CampaignsHeader";

export default function CampaignsPage() {

  const [activeKey, setActiveKey] = useState("1");

  const onChange = (key: string) => {
    setActiveKey(key);
  };

  const { TabPane } = Tabs;

  return (
    <>
      <CampaignsHeader />
      <div className="mt-6">
        <Tabs
          className='custom-tab'
          defaultActiveKey="1"
          onChange={onChange}
          tabBarStyle={{
            color: "#999",
            fontSize: "16px",
          }}
          tabBarExtraContent={
            <Button
              leftIcon={<FaPlus />}
              className='w-[230px] relative right-[20px] hidden md:flex'
            >
              Create a new Campaign
            </Button>
          }>
          <TabPane tab="Active Campaigns" key="1" >
            <ActiveCampaignsTable />
          </TabPane>
          <TabPane tab="Completed Campaigns" key="2">
            <CompletedCampaignsTable />
          </TabPane>
          <TabPane tab="Campaigns Under Review" key="3">
            <CampaignsUnderReviewTable />
          </TabPane>
          <TabPane tab="Draft" key="4">
            <CampaignDraftTable />
          </TabPane>
        </Tabs>


      </div>
    </>
  )
};
