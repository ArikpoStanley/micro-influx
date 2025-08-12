import React from "react";

import { FinanceProps } from "@/types";

export default function Finance({ finance }: { finance: FinanceProps }) {
  return (
    <div className="my-7 text-white">
      <p className="text-sm font-normal">{finance.title}</p>
      <h2 className="text-2xl font-medium">{finance.amount}</h2>
    </div>
  );
}
