import React from "react";

export default function DownloadReceiptBtn() {
  return (
    <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-primary">
      <div><svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.00195 14.002V16.002C1.00195 16.5324 1.21267 17.0411 1.58774 17.4162C1.96281 17.7912 2.47152 18.002 3.00195 18.002H15.002C15.5324 18.002 16.0411 17.7912 16.4162 17.4162C16.7912 17.0411 17.002 16.5324 17.002 16.002V14.002M4.00195 8.00195L9.00195 13.002M9.00195 13.002L14.002 8.00195M9.00195 13.002V1.00195" stroke="#053559" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</div>
      <p className="text-[12px] font-bold minDesktop:text-[16px]">
        Download Receipt
      </p>
    </button>
  );
}
