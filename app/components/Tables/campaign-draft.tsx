import { Progress } from "antd";
import { FiExternalLink } from "react-icons/fi";
import ImageAndNameComponent from "./image-and-name-component";


function CampaignDraft() {
    return (
        <div className="flex border-t border-b-whiteDark py-6 justify-between items-center">
            <ImageAndNameComponent imageUrl={"/images/campaign1.png"} name={"TechGuru PM Review Series"} />

            <div className="flex items-center gap-4 ">
                <Progress
                    percent={60}
                    status="active"
                    strokeColor="#053559"
                    trailColor="#B4DFFF"
                    className="w-[200px]"
                />
                <FiExternalLink className="size-6 text-blueNormal cursor-pointer" />
            </div>

        </div>
    )
}

export default CampaignDraft