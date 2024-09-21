import LocalFont from "next/font/local";

import "./globals.css";

const sfPro = LocalFont({
  src: [
    {
      path: "./fonts/sf-pro/SF-Pro-Display-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/sf-pro/SF-Pro-Display-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/sf-pro/SF-Pro-Display-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/sf-pro/SF-Pro-Display-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro",
  fallback: ["system-ui"],
  preload: true,
});
const neue = LocalFont({
  src: [
    {
      path: "./fonts/neue/Neue-Montreal-Light-300.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/neue/Neue-Montreal-Regular-400.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/neue/Neue-Montreal-Medium-500.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/neue/Neue-Montreal-Bold-700.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue",
  fallback: ["system-ui"],
  preload: true,
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sfPro.variable} ${neue.variable}`}>
        {children}
        <div id="modal"></div>
      </body>
    </html>
  );
}
