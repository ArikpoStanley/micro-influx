import { facebookIcon, instagramIcon, tiktokIcon, twitterIcon, youtubeIcon } from "@/helpers/svgs";

function SocialMediaIconTray() {
    return (
        <div className="mb-3">
            <p className="mb-1 text-base font-bold text-blueDarker">Campaign Channels</p>
            <div className="flex items-center gap-2">
                {instagramIcon()}
                {tiktokIcon()}
                {youtubeIcon()}
                {twitterIcon()}
                {facebookIcon()}
                <p className="text-[13px] text-primary">+ 2 more</p>
            </div>
        </div>

    );
}

export default SocialMediaIconTray;