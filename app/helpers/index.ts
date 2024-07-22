export function isCampaignsPage(pathname: string) {
  return pathname.startsWith("/campaigns");
}

export function isEarningsPage(pathname: string) {
  return pathname.startsWith("/earning-history");
}
export function isDashboardPage(pathname: string) {
  return pathname.startsWith("/dashboard");
}

export function isProfilePage(pathname: string) {
  return pathname.startsWith("/profile");
}

export function isAuthPage(pathname: string) {
  const authPages = [
    "/log-in",
    "/sign-up",
    "/forgot-password",
    "/registration",
    "/success",
    "/verified",
    "/verify-email",
    "/reset-password",
    "/sign-up/business",
    "/sign-up/influencer",
    
  ];
  return authPages.includes(pathname);
}
