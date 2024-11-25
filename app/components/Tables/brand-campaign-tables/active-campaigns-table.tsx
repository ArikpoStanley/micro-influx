import { Table } from "antd";
import Image from "next/image";
import Badge from "@/components/texts/Badge";

import ImageAndNameComponent from "../image-and-name-component";

function ChatSVG() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.15253e-06 12C9.15253e-06 5.37257 5.37258 0 12 0C18.6274 0 24 5.37257 24 12C24 18.6274 18.6274 24 12 24C9.97029 24 8.05543 23.4951 6.37715 22.6037L1.63887 23.9511C1.41865 24.0136 1.18576 24.0161 0.964253 23.9584C0.742745 23.9007 0.540651 23.785 0.378843 23.6231C0.217034 23.4612 0.101379 23.259 0.0438226 23.0375C-0.0137339 22.8159 -0.0111052 22.583 0.0514377 22.3629L1.39887 17.6254C0.477998 15.8935 -0.00241817 13.9615 9.15253e-06 12ZM6.85715 9.42857C6.85715 9.6559 6.94745 9.87392 7.1082 10.0347C7.26895 10.1954 7.48696 10.2857 7.71429 10.2857H16.2857C16.513 10.2857 16.7311 10.1954 16.8918 10.0347C17.0526 9.87392 17.1429 9.6559 17.1429 9.42857C17.1429 9.20124 17.0526 8.98323 16.8918 8.82248C16.7311 8.66173 16.513 8.57143 16.2857 8.57143H7.71429C7.48696 8.57143 7.26895 8.66173 7.1082 8.82248C6.94745 8.98323 6.85715 9.20124 6.85715 9.42857ZM7.71429 13.7143C7.48696 13.7143 7.26895 13.8046 7.1082 13.9653C6.94745 14.1261 6.85715 14.3441 6.85715 14.5714C6.85715 14.7988 6.94745 15.0168 7.1082 15.1775C7.26895 15.3383 7.48696 15.4286 7.71429 15.4286H12.8571C13.0845 15.4286 13.3025 15.3383 13.4632 15.1775C13.624 15.0168 13.7143 14.7988 13.7143 14.5714C13.7143 14.3441 13.624 14.1261 13.4632 13.9653C13.3025 13.8046 13.0845 13.7143 12.8571 13.7143H7.71429Z" fill="#BFBFBF"/>
    </svg>
  );
}

function ChatSVGUnread() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_9940_6302)">
<path d="M9.15253e-06 12C9.15253e-06 5.37257 5.37258 0 12 0C18.6274 0 24 5.37257 24 12C24 18.6274 18.6274 24 12 24C9.97029 24 8.05543 23.4951 6.37715 22.6037L1.63887 23.9511C1.41865 24.0136 1.18576 24.0161 0.964253 23.9584C0.742745 23.9007 0.540651 23.785 0.378843 23.6231C0.217034 23.4612 0.101379 23.259 0.0438226 23.0375C-0.0137339 22.8159 -0.0111052 22.583 0.0514377 22.3629L1.39887 17.6254C0.477998 15.8935 -0.00241817 13.9615 9.15253e-06 12ZM6.85715 9.42857C6.85715 9.6559 6.94745 9.87392 7.1082 10.0347C7.26895 10.1954 7.48696 10.2857 7.71429 10.2857H16.2857C16.513 10.2857 16.7311 10.1954 16.8918 10.0347C17.0526 9.87392 17.1429 9.6559 17.1429 9.42857C17.1429 9.20124 17.0526 8.98323 16.8918 8.82248C16.7311 8.66173 16.513 8.57143 16.2857 8.57143H7.71429C7.48696 8.57143 7.26895 8.66173 7.1082 8.82248C6.94745 8.98323 6.85715 9.20124 6.85715 9.42857ZM7.71429 13.7143C7.48696 13.7143 7.26895 13.8046 7.1082 13.9653C6.94745 14.1261 6.85715 14.3441 6.85715 14.5714C6.85715 14.7988 6.94745 15.0168 7.1082 15.1775C7.26895 15.3383 7.48696 15.4286 7.71429 15.4286H12.8571C13.0845 15.4286 13.3025 15.3383 13.4632 15.1775C13.624 15.0168 13.7143 14.7988 13.7143 14.5714C13.7143 14.3441 13.624 14.1261 13.4632 13.9653C13.3025 13.8046 13.0845 13.7143 12.8571 13.7143H7.71429Z" fill="#0D98FE"/>
<circle cx="21" cy="3" r="3" fill="#FF3366"/>
</g>
<defs>
<clipPath id="clip0_9940_6302">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>
  );
}




function ActiveCampaignsTable() {
  interface DataSourceItem {
    title: string;
    key: string;
    date: string;
    status: string;
    read: boolean;
  }
  const dataSource: DataSourceItem[] = [
    {
      key: "1",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: true,
    },
    {
      key: "2",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: false
    },
    {
      key: "3",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: false
    },
    {
      key: "4",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: false
    },
    {
      key: "5",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: true 
    },
    {
      key: "6",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read:false
    },
    {
      key: "7",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read:false
    },
    {
      key: "8",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: true,
    },
    {
      key: "9",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: false
    },
    {
      key: "10",
      title: "TechGuru Tech Review Series",
      date: "Feb 25, 2022",
      status: "Open Campaign",
      read: true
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
      title: "Date Published",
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
            text.toLowerCase().includes("reject") ? "pinkLight" : "blueLight"
          }
        >
          {text}
        </Badge>
      ),
    },
    {
      title: "",
      dataIndex: "read", // Use 'read' as the data index
      key: "read",
      render: (read: boolean): JSX.Element => (
        <div>
          {read ? ChatSVG() : ChatSVGUnread()}
        </div>
      ),
    },
  ];
  

  return (
    <div className="bg-white">
  <Table
    dataSource={dataSource}
    columns={columns}
    className="custom-table lg:block hidden"
    pagination={{ position: ["bottomCenter"] }} // Center-aligns pagination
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
        <p className="text-[12px] font-medium text-[#595959]">{data.date}</p>
      </div>
    </div>
<div>
{data?.read ? ChatSVG() : ChatSVGUnread()}
</div>
</div>
  ))}
</div>
</div>

  );
}

export default ActiveCampaignsTable;
