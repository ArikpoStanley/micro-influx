import React from "react";

import CampaignChannels from "@/components/CampaignChannels";

export default function EarningsDetailPageBody() {
  return (
    <div className="mt-4 flex flex-col gap-6 minDesktop:mt-6 lg:p-3 md:p-3 p-0">
      <div>
        <h6 className="mb-2 font-bold text-primary">
          Campaign Goals and Objective
        </h6>
        <p className="mb-1 text-navyBlueNormal">
          Increase brand awareness and trust in TechGuru&apos;s latest tech
          products. Drive website traffic and boost sales by providing detailed
          insights into the features and benefits of each product. Sponsored
          posts with affiliate links for additional commission.
        </p>
        <p>
          
          Enim nulla cursus non mauris vulputate amet tellus amet dui. Enim vel
          risus vel tincidunt interdum{" "}
        </p>

        <ul className="my-8 ml-4 list-disc">
          <li>Cursus diam vestibulum orci eleife</li>
          <li>nd massa quis faucibus quisque.</li>
          <li>Consectetur sodales faucibus dignissi</li>
          <li>m varius nascetur blandit ornare ultricies</li>
        </ul>

        <p>
          . Arcu eu scelerisque aliquam lorem et sed est nulla diam. In sagittis
          mauris cras sit a tellus nulla libero felis. In nisl tellus vitae in
          velit etiam rhoncus. Euismod purus massa mollis lobortis. Gravida
          integer id malesuadam pulvinar arcu eleifend metus odio vulputate enim
          justo. Proin proin viverra tortor lectus id et eu. Sagittis mattis
          quis vulputate massa volutpat integer nec.{" "}
        </p>
      </div>

      <div>
        <h6 className="mb-2 font-bold text-primary">Target Audience</h6>
        <ul className="ml-4 list-disc">
          <li>Tech enthusiasts</li>
          <li>Gadget lovers</li>
          <li>Early Tech Adopters</li>
        </ul>
      </div>

      <div>
        <h6 className="mb-2 font-bold text-primary">Campaign Deliverables</h6>
        <ul className="ml-4 list-disc">
          <li>Post a YouTube product review video</li>
          <li>Detailed blog posts</li>
          <li>5 Instagram stories showcasing the products.</li>
        </ul>
      </div>

      <div>
        <h6 className="mb-2 font-bold text-primary">Campaign Channels</h6>
        <CampaignChannels />
      </div>
    </div>
  );
}
