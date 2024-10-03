import Badge from "@/components/texts/Badge";
import { Table } from "antd";
import ImageAndNameComponent from "../image-and-name-component";



function CampaignsUnderReviewTable() {
    // build a component for title: 'TechGuru Tech Review Series', that contains the image, so u just the name and image string as props

    const dataSource = [
        {
            key: '1',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Under Review',
            slots: '984k Influencer Slots',
        },
        {
            key: '2',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Fix Campaign',
            slots: '984k Influencer Slots',
        },
        {
            key: '3',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Under Review',
            slots: '984k Influencer Slots',
        },
        {
            key: '4',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Under Review',
            slots: '984k Influencer Slots',
        },
        {
            key: '5',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Fix Campaign',
            slots: '984k Influencer Slots',
        },
        {
            key: '6',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Under Review',
            slots: '984k Influencer Slots',
        },
        {
            key: '7',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Under Review',
            slots: '984k Influencer Slots',
        },
        {
            key: '8',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Fix Campaign',
            slots: '984k Influencer Slots',
        },
        {
            key: '9',
            title: 'TechGuru Tech Review Series',
            date: "26 Days",
            status: 'Under Review',
            slots: '984k Influencer Slots',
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
            title: 'Date Submitted',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: ((text: string) => <Badge className="w-auto" variant={text.toLowerCase().includes('fix') ? 'pinkLight' : 'blueLight'}>{text}</Badge>)
        },
        {
            title: 'Available Slots',
            dataIndex: 'slots',
            key: 'slots',
        },
    ];

    return (
        <div className="l">
            <Table dataSource={dataSource} columns={columns} className="custom-table" />
        </div>
    )
}

export default CampaignsUnderReviewTable