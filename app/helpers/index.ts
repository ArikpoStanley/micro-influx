export function isCampaignsPage(pathname: string) {
    return pathname.startsWith("/campaigns") || pathname.startsWith('/profile');
}