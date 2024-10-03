import Badge from "@/components/texts/Badge";
import { Table } from "antd";
import ImageAndNameComponent from "../image-and-name-component";



function CompletedCampaignsTable() {

    const dataSource = [
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
        },
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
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
            title: 'Timeline',
            dataIndex: 'timeline',
            key: 'timeline',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: ((text: string) => <Badge className="w-auto" variant={text.toLowerCase().includes('reject') ? 'pinkLight' : 'cyanLight'}>{text}</Badge>)
        },
        {
            title: 'Total Cost',
            dataIndex: 'total',
            key: 'total',
        },
    ];

    return (
        <div className="bg-white">
            <Table dataSource={dataSource} columns={columns} className="custom-table" />;
        </div>
    )
}

export default CompletedCampaignsTable