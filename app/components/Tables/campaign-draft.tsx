import { Progress, Table } from "antd";
import { FiExternalLink } from "react-icons/fi";
import ImageAndNameComponent from "./image-and-name-component";
import Image from "next/image";
function CampaignDraft() {
  const dataSource = [
    {
      key: "1",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "2",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "3",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "4",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "5",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "6",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "7",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign2.png",
    },
    {
      key: "8",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign3.png",
    },
    {
      key: "9",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign1.png",
    },
    {
      key: "10",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign2.png",
    },
    {
      key: "11",
      title: "TechGuru Tech Review Series",
      timeline: "Feb 25, 2022",
      status: "Completed",
      total: "$4,000,000",
      imageUrl: "/images/campaign3.png",
    },
  ];

  const columns = [
    {
      title: (
        <span className="font-semibold text-primary text-base">
          Campaign Title
        </span>
      ),
      dataIndex: "title",
      key: "title",
      render: (title: string) => (
        <ImageAndNameComponent
          imageUrl={"/images/campaign1.png"}
          name={title}
        />
      ),
      width: "30%", // Stick to the left
    },
    {
      title: "",
      dataIndex: "progress",
      key: "progress",
      render: () => (
        <div className="flex items-center gap-4 justify-end">
          <div className="flex items-center gap-1">
            <Progress
              percent={60}
              status="active"
              strokeColor="#053559"
              trailColor="#B4DFFF"
              className="w-[200px]"
              format={(percent) => (
                <span style={{ fontSize: "16px", color: "#000", marginLeft: 10 }}>
                  {percent}%
                </span>
              )}
            />
            <p className="font-normal text-[16px]">Complete</p>
          </div>
          <FiExternalLink className="size-6 cursor-pointer text-blueNormal" />
        </div>
      ),
      width: "30%", // Stick to the right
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
      <style jsx global>{`
        .custom-table {
          table-layout: fixed; /* Ensures columns stick to assigned widths */
        }
      `}</style>

<div className="lg:hidden block">
  {dataSource?.map((data, index) => (
   <div key={index} className="flex justify-between flex-row md:p-3 border-b items-center py-2">
     <div className="flex items-center gap-2" key={data.key}>
      <div>
        <Image src={"/images/campaign1.png"} height={60} width={60} alt="" />
      </div>
      <div> 
        <p className="text-[12px] font-medium text-[#0D98FE]">{data.title}</p>
        <div className="flex flex-col">
  <Progress
    percent={26}
    strokeColor="#053559"
    trailColor="#B4DFFF"
    className="w-full"
    showInfo={false} // Hides the default percentage display on the progress bar
  />
  <span className="text-sm text-gray-600 mt-1">
    26% Complete
  </span>
</div>
      </div>
    </div>
<div>

<div className="flex flex-col gap-6">
<div>{data?.timeline}</div>
<FiExternalLink className="size-4 cursor-pointer text-blueNormal self-end " />
</div>

</div>
</div>
  ))}
</div>
    </div>
  );
}

export default CampaignDraft;
