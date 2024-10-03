import Badge from "@/components/texts/Badge";
import { Table } from "antd";
import { PiChatCircleTextDuotone } from "react-icons/pi";
import ImageAndNameComponent from "../image-and-name-component";



function ActiveCampaignsTable() {

    const dataSource = [
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Ongoing Campaign',
        },
        {
            key: '2',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Rejected Campaign',
        },
        {
            key: '3',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Ongoing Campaign',
        },
        {
            key: '4',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Rejected Campaign',
        },
        {
            key: '5',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Ongoing Campaign',
        },
        {
            key: '6',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Rejected Campaign',
        },
        {
            key: '7',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Ongoing Campaign',
        },
        {
            key: '8',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Rejected Campaign',
        },
        {
            key: '9',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Rejected Campaign',
        },
        {
            key: '10',
            title: 'TechGuru Tech Review Series',
            date: "Feb 25, 2022",
            status: 'Rejected Campaign',
        },
    ];

    const columns = [
        {
            title: 'Campaign Title',
            dataIndex: 'title',
            key: 'title',
            render: (() => <ImageAndNameComponent imageUrl={"/images/campaign1.png"} name={"TechGuru PM Review Series"} />)

        },
        {
            title: 'Date Published',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: ((text: string) => <Badge className="w-auto" variant={text.toLowerCase().includes('reject') ? 'pinkLight' : 'blueLight'}>{text}</Badge>)
        },
        {
            title: '',
            dataIndex: 'date',
            key: 'date',
            render: (() => (<PiChatCircleTextDuotone className="size-6 border-none" />))
        },
    ];

    return (
        <div className="bg-white">
            <Table dataSource={dataSource} columns={columns} className="custom-table" />;
        </div>
    )
}

export default ActiveCampaignsTable