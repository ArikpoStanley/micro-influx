/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";

import { Inter } from "next/font/google";

import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="grid min-h-screen w-full grid-cols-1 justify-between md:grid-cols-2">
          <div className="w-full px-4 py-[56px] md:grid md:place-content-center md:px-20">
            {children}
          </div>
          <div className="relative hidden flex-col md:flex">
            <Image
              src="/images/auth-image.png"
              alt="Auth image"
              width={500}
              height={700}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 h-full bg-auth-sidebar-gradient"></div>
            <div className="absolute bottom-0 left-0 right-0 z-50 flex flex-col px-[46px] text-white">
              <p className="text-[32px] font-medium">
                Expand Your Reach And Spotlight Talents With Us!
              </p>
              <p className="mb-6 mt-4 text-xl font-normal">
                Unlock the power of our platform! Whether you're a brand looking
                to amplify your reach or an influencer ready to showcase your
                talents, we've got tailored opportunities waiting for you.
                Choose your path and sign up today to start your journey with
                us. The spotlight is yours – let's make it shine!
              </p>
              <div className="mb-[85px]">
                <div className="flex">
                  <Image
                    src="/svgs/auth-ellipse-1.svg"
                    alt="Auth image"
                    width={50}
                    height={50}
                    className="z-50 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-2.svg"
                    alt="Auth image"
                    width={50}
                    height={50}
                    className="relative right-[10px] z-40 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-3.svg"
                    alt="Auth image"
                    width={50}
                    height={50}
                    className="relative right-5 z-30 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-4.svg"
                    alt="Auth image"
                    width={50}
                    height={50}
                    className="relative right-[30px] z-20 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-5.svg"
                    alt="Auth image"
                    width={50}
                    height={50}
                    className="relative right-10 z-10 h-12 w-12 rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
