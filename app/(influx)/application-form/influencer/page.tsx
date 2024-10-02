import InfluencerApplicationHeader from "@/components/headers/influencer-application-form-header";
import InfluencerApplicationForm from "@/components/influx-forms/influencer-application-form";
import { Heading } from "@/components/texts";
import { Campaigns } from "@/data/dummyDatas";
import {
    hamburgerMenu,
    tailedBackArrow, tailedBackArrowSm
} from "@/helpers/svgs";
import { CampaignProps } from "@/types";

function Page() {
    const campaign = Campaigns.find(
        (campaign: CampaignProps) => campaign.id === 1
    );

    return (
        <>
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                    <span className="hidden md:flex">
                        {tailedBackArrow()}
                    </span>
                    <span className="md:hidden">
                        {tailedBackArrowSm()}
                    </span>
                    <Heading className="md:text-[25px] font-medium text-base">Application Form</Heading>
                </div>
                <button className="md:hidden">{hamburgerMenu()}</button>
            </div>

            {/* Conditionally render the header if campaign exists */}
            {campaign ? (
                <InfluencerApplicationHeader campaign={campaign} userType="brand" />
            ) : (
                <p>No campaign found.</p> // Optional fallback UI if campaign is undefined
            )}

            <div className="md:shadow-cardShadow mt-4 bg-white px-4 py-4 md:flex md:gap-[100px] md:rounded-2xl md:px-20 md:py-10">
                <div className="flex gap-16 md:w-[45%]">
                    <div>
                        <Heading className="text-[18px] font-medium">Let’s Start with a strong title and campaign type.</Heading>
                        <p className="text-whiteDarker text-base font-normal">
                            This helps your job post stand out to the right candidates. It’s the first thing they’ll see, so make it count!
                        </p>
                    </div>
                </div>

                <div>
                    <InfluencerApplicationForm />
                </div>
            </div>
        </>
    );
}

export default Page;
