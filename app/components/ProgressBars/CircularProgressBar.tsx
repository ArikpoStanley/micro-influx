import { Progress } from "antd";

export default function CircularProgressBar({ percent }: { percent: number }) {
  return (
    <Progress
      strokeColor="#053559"
      trailColor="transparent"
      type="circle"
      percent={percent}
      className="h-max font-bold text-primary"
    />
  );
}
