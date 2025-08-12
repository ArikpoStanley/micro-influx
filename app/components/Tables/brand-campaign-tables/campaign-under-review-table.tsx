import { Table } from "antd";
import Image from "next/image";
import Badge from "@/components/texts/Badge";

import ImageAndNameComponent from "../image-and-name-component";

function CampaignsUnderReviewTable() {
  // build a component for title: 'TechGuru Tech Review Series', that contains the image, so u just the name and image string as props

  const dataSource = [
    {
      key: "1",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Under Review",
      slots: "984k Influencer Slots",
    },
    {
      key: "2",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Fix Campaign",
      slots: "984k Influencer Slots",
    },
    {
      key: "3",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Under Review",
      slots: "984k Influencer Slots",
    },
    {
      key: "4",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Under Review",
      slots: "984k Influencer Slots",
    },
    {
      key: "5",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Fix Campaign",
      slots: "984k Influencer Slots",
    },
    {
      key: "6",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Under Review",
      slots: "984k Influencer Slots",
    },
    {
      key: "7",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Under Review",
      slots: "984k Influencer Slots",
    },
    {
      key: "8",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Fix Campaign",
      slots: "984k Influencer Slots",
    },
    {
      key: "9",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Under Review",
      slots: "984k Influencer Slots",
    },
  ];
  const columns = [
    {
      title: "Campaign Title",
      dataIndex: "title",
      key: "title",
      render: () => (
        <ImageAndNameComponent
          imageUrl={"/images/campaign1.png"}
          name={"TechGuru PM Review Series"}
        />
      ),
    },
    {
      title: "Date Submitted",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text: string) => (
        <Badge
          className="w-auto"
          variant={
            text.toLowerCase().includes("fix") ? "pinkLight" : "blueLight"
          }
        >
          {text}
        </Badge>
      ),
    },
    {
      title: "Available Slots",
      dataIndex: "slots",
      key: "slots",
    },
  ];

  return (
    <div className="l">
      <Table
        dataSource={dataSource}
        columns={columns}
        className="custom-table lg:block hidden"
        pagination={{ position: ["bottomCenter"] }}
      />

<div className="lg:hidden block">
  {dataSource?.map((data, index) => (
   <div key={index} className="flex justify-between flex-row md:p-3 border-b py-2">
     <div className="flex items-center gap-2" key={data.key}>
      <div>
        <Image src={"/images/campaign1.png"} height={60} width={60} alt="" />
      </div>
      <div> 
        <p className="text-[12px] font-medium text-[#0D98FE]">{data.title}</p>
        <p className="text-base font-medium text-primary">{data.title}</p>
        <p className="text-[12px] font-medium text-[#595959]">{data.slots}</p>
      </div>
    </div>
<div>
{data?.date}
</div>
</div>
  ))}
</div>
    </div>
  );
}

export default CampaignsUnderReviewTable;
