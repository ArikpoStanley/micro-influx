import React from "react";

import { TableHeaderProps } from "@/types";

export default function TableHeader({
  headers,
}: {
  headers: Array<TableHeaderProps>;
}) {
  return (
    <div className="hidden grid-cols-5 justify-between rounded-t-2xl px-6 py-4 text-left font-medium text-primary shadow minDesktop:grid">
      <p className="col-span-2">{headers[0].title}</p>
      {headers.slice(1).map((header, index) => (
        <p className="" key={index}>
          {header.title}
        </p>
      ))}
    </div>
  );
}
