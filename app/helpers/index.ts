export function isRequiredPage(pathname: string, interestedPage: string) {
  return pathname.startsWith(interestedPage);
}

export const authPages = [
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

export function isAuthPage(pathname: string) {
  
  return authPages.includes(pathname);
}
