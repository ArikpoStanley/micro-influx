import SocialMediaIconTray from "./social-media-icon-tray";
import { Heading } from "./texts";

function CampaignGoalsAndObjectives() {
  return (
    <div className="flex flex-col gap-6">
    <div className="flex flex-col gap-8">
    <div>
        <Heading className="text-base font-bold">
          Campaign Goals and Objective
        </Heading>
        <p className="text-justify font-normal text-navyBlueNormal">
          Increase brand awareness and trust in TechGuru&apos;s latest tech
          products. Drive website traffic and boost sales by providing detailed
          insights into the features and benefits of each product. Sponsored
          posts with affiliate links for additional commission. Enim nulla
          cursus non mauris vulputate amet tellus amet dui. Enim vel risus vel
          tincidunt interdum Cursus diam vestibulum orci eleife nd massa quis
          faucibus quisque. Consectetur sodales faucibus dignissi m varius
          nascetur blandit ornare ultricies . Arcu eu scelerisque aliquam lorem
          et sed est nulla diam. In sagittis mauris cras sit a tellus nulla
          libero felis. In nisl tellus vitae in velit etiam rhoncus. Euismod
          purus massa mollis lobortis. Gravida integer id malesuadam pulvinar
          arcu eleifend metus odio vulputate enim justo. Proin proin viverra
          tortor lectus id et eu. Sagittis mattis quis vulputate massa volutpat
          integer nec.
        </p>
      </div>

      <ul className=" ml-4 list-disc">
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
        <Heading className="text-base font-bold">Target Audience</Heading>
        <ul className="list-disc pl-6 font-normal text-navyBlueNormal">
          <li>Tech enthusiasts</li>
          <li>Gadget lovers</li>
          <li>Early Tech Adopters</li>
        </ul>
      </div>
      <div>
        <Heading className="text-base font-bold">Campaign Deliverables</Heading>
        <ul className="list-disc pl-6 font-normal text-navyBlueNormal">
          <li>Tech enthusiasts</li>
          <li>Gadget lovers</li>
          <li>Early Tech Adopters</li>
        </ul>
      </div>

      <div>
        <SocialMediaIconTray />
      </div>
    </div>
  );
}

export default CampaignGoalsAndObjectives;
