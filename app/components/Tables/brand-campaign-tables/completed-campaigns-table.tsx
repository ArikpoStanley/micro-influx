import { Table } from "antd";
import Image from "next/image";
import Badge from "@/components/texts/Badge";

import ImageAndNameComponent from "../image-and-name-component";

function CompletedCampaignsTable() {
  const dataSource = [
    {
      key: "1",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "2",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "3",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "4",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "5",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "6",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "7",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign2.png",
    },
    {
      key: "8",
      title: "TechGuru Tech Review Series",
      timeline: "26 Days",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign3.png",
    },
  ];
  const columns = [
    {
      title: "Campaign Title",
      dataIndex: "title",
      key: "title",
      render: (title: string) => (
        <ImageAndNameComponent
          imageUrl={"/images/campaign1.png"}
          name={title}
        />
      ),
    },
    {
      title: "Timeline",
      dataIndex: "timeline",
      key: "timeline",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text: string) => (
        <Badge
          className="w-auto"
          variant={
            text.toLowerCase().includes("reject") ? "pinkLight" : "cyanLight"
          }
        >
          {text}
        </Badge>
      ),
    },
    {
      title: "Total Cost",
      dataIndex: "total",
      key: "total",
    },
  ];

  return (
    <div className="bg-white">
      <Table
        dataSource={dataSource}
        columns={columns}
        className="custom-table lg:block hidden"
        pagination={{ position: ["bottomCenter"] }}
      />

<div className="lg:hidden block">
  {dataSource?.map((data, index) => (
   <div key={index} className="flex justify-between flex-row md:p-3 border-b items-center py-2">
     <div className="flex items-center gap-2" key={data.key}>
      <div>
        <Image src={"/images/campaign1.png"} height={60} width={60} alt="" />
      </div>
      <div> 
        <p className="text-[12px] font-medium text-[#0D98FE]">{data.title}</p>
        <p className="text-base font-medium text-blueDarker">{data.title}</p>
        <p className="text-[12px] font-medium text-[#595959]">{data.total}</p>
      </div>
    </div>
<div>
{data?.timeline}
</div>
</div>
  ))}
</div>

    </div>
  );
}

export default CompletedCampaignsTable;
