import { Progress } from "antd";
import { FiExternalLink } from "react-icons/fi";
import ImageAndNameComponent from "./image-and-name-component";

function CampaignDraft() {
  return (
    <div className="flex items-center justify-between border-t border-b-whiteDark py-6">
      <ImageAndNameComponent
        imageUrl={"/images/campaign1.png"}
        name={"TechGuru PM Review Series"}
      />

      <div className="flex items-center gap-4">
       <div className="flex items-center gap-1">
       <Progress
      percent={60}
      status="active"
      strokeColor="#053559"
      trailColor="#B4DFFF"
      className="w-[200px]"
      format={(percent) => (
        <span style={{ fontSize: "16px", color: "#000", marginLeft: 10}}>{percent}%</span>
      )}
    />
        <p className="font-normal text-[16px]">Complete</p>
       </div>
        <FiExternalLink className="size-6 cursor-pointer text-blueNormal" />
      </div>
    </div>
  );
}

export default CampaignDraft;
