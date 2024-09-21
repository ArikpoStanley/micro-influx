import React from "react";

import { Progress } from "antd";

export default function CircularProgressBar({ percent }: { percent: number }) {
  return (
    <Progress
      strokeColor="#053559"
      type="circle"
      percent={percent}
      className="font-bold text-primary"
    />
  );
}
