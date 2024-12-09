import Image from "next/image";

import CampaignChannels from "@/components/CampaignChannels";

export default function TransactionsDetail({ isDropDownInfo = false }) {
  return (
    <div className="mt-4 flex flex-col gap-6 minDesktop:mt-6">
      <div>
        <h6
          className={`mb-2 font-bold ${!isDropDownInfo ? "text-primary" : ""}`}
        >
          {isDropDownInfo ? "Campaign Goals and Objective" : "My Bio"}
        </h6>
        <p className={`mb-1 ${!isDropDownInfo ? "text-navyBlueNormal" : ""}`}>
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

      {isDropDownInfo ? (
        <div>
          <h6
            className={`mb-2 font-bold ${!isDropDownInfo ? "text-primary" : ""}`}
          >
            Target Audience
          </h6>
          <ul className="ml-4 list-disc">
            <li>Tech enthusiasts</li>
            <li>Gadget lovers</li>
            <li>Early Tech Adopters</li>
          </ul>
        </div>
      ) : null}

      {isDropDownInfo ? (
        <div>
          <h6
            className={`mb-2 font-bold ${!isDropDownInfo ? "text-primary" : ""}`}
          >
            Campaign Deliverables
          </h6>
          <ul className="ml-4 list-disc">
            <li>Post a YouTube product review video</li>
            <li>Detailed blog posts</li>
            <li>5 Instagram stories showcasing the products.</li>
          </ul>
        </div>
      ) : null}
      {!isDropDownInfo && (
        <div>
          <h6 className="mb-2 font-bold text-primary">Content Category </h6>
          <div className="flex items-center justify-start">
            <div className="flex w-full max-w-[38.125rem] flex-wrap items-center gap-2 [&>div]:rounded-[0.5rem] [&>div]:bg-blue-100 [&>div]:px-4 [&>div]:py-2 [&>div]:leading-[1.6rem] [&>div]:text-[#053559]">
              <div>Blog Post</div>
              <div>Video Content</div>
              <div>Social Media Post</div>
              <div>Podcast</div>
              <div>Infographics</div>
            </div>
          </div>
        </div>
      )}

      <div>
        <h6
          className={`mb-2 font-bold ${!isDropDownInfo ? "text-primary" : ""}`}
        >
          Campaign Channels
        </h6>
        {!isDropDownInfo ? (
          <CampaignChannels />
        ) : (
          <div className="flex items-center gap-[11.99px]">
            <div className="relative h-[2rem] w-[2rem]">
              <Image
                src="/svgs/instagram-white.svg"
                alt="instagram"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[2rem] w-[2rem]">
              <Image
                src="/svgs/tiktok-white.svg"
                fill
                alt="tiktok"
                className="object-cover"
              />
            </div>
            <div className="relative h-[2rem] w-[2rem]">
              <Image
                fill
                src="/svgs/youtube-white.svg"
                alt="youtube"
                className="object-cover"
              />
            </div>
            <div className="relative h-[2rem] w-[2rem]">
              <Image
                fill
                src="/svgs/twitter-white.svg"
                alt="twitter"
                className="object-cover"
              />
            </div>
            <div className="relative h-[2rem] w-[2rem]">
              <Image
                fill
                src="/svgs/facebook-white.svg"
                alt="facebook"
                className="object-cover"
              />
            </div>

            <p className="font-sf text-[14px] leading-[1.4rem] text-white">
              + 2 more
            </p>
          </div>
        )}
      </div>

      {!isDropDownInfo && (
        <div>
          <h6 className="mb-2 font-bold text-primary">Attachment</h6>
          <div className="flex items-center gap-2">
            <div className="relative h-[5rem] w-[5rem] md:h-[7.5rem] md:w-[7.5rem]">
              <Image
                src="/images/attachment-1.png"
                alt="Attachment"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[5rem] w-[5rem] md:h-[7.5rem] md:w-[7.5rem]">
              <Image
                src="/images/attachment-2.png"
                fill
                alt="Oakland"
                className="object-cover"
              />
            </div>
            <div className="relative h-[5rem] w-[5rem] md:h-[7.5rem] md:w-[7.5rem]">
              <Image
                fill
                src="/images/attachment-3.png"
                alt="Kin Folk"
                className="object-cover"
              />
            </div>
            <div className="relative h-[5rem] w-[5rem] md:h-[7.5rem] md:w-[7.5rem]">
              <Image
                fill
                src="/images/attachment-4.png"
                alt="Egna"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
