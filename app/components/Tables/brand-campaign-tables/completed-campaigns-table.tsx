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
            imageUrl: "/images/campaign1.png"

        },
        {
            key: '2',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign1.png"
        },
        {
            key: '3',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign1.png"

        },
        {
            key: '4',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign1.png"
        },
        {
            key: '5',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign1.png"

        },
        {
            key: '6',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign1.png"
        },
        {
            key: '7',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign2.png"

        },
        {
            key: '8',
            title: 'TechGuru Tech Review Series',
            timeline: "26 Days",
            status: 'Completed',
            total: '$4,000,000',
            imageUrl: "/images/campaign3.png"
        },
    ];
    const columns = [
        {
            title: 'Campaign Title',
            dataIndex: 'title',
            key: 'title',
            render: ((title: string) => <ImageAndNameComponent imageUrl={"/images/campaign1.png"} name={title} />)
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