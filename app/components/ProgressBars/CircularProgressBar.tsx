import { Progress } from "antd";

export default function CircularProgressBar({
  percent,
  size = undefined,
}: {
  percent: number;
  size?: number | undefined;
}) {
  return (
    <Progress
      size={size}
      strokeColor="#053559"
      trailColor="transparent"
      type="circle"
      percent={percent}
      className="h-max font-bold text-primary"
    />
  );
}
