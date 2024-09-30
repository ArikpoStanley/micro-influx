import { Progress } from "antd";
import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";


function CampaignDraft() {
    return (
        <div className="flex border-t border-b-whiteDark py-6 justify-between items-center">
            <div className="flex items-center gap-4">
                <div>
                    <Image src={'/images/campaign2.png'} height={40} width={40} alt="" />
                </div>
                <p className="text-base font-medium text-blueDarker">TechGuru Tech Review Series</p>
            </div>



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