/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="relative grid w-full grid-cols-1 justify-between lg:grid-cols-2">
        <div className="flex min-h-screen w-full items-center justify-center">
          <div className="w-full px-4 md:px-20">
            <div className="w-full">{children}</div>
          </div>
        </div>

        <div className="hidden lg:block lg:h-full">
          <div className="fixed top-0 h-full w-1/2 bg-[url('/images/auth-image.png')] bg-cover bg-[center_33%] bg-no-repeat pt-16">
            <div className="absolute bottom-0 left-0 right-0 h-full bg-auth-sidebar-gradient"></div>
            <div className="absolute bottom-0 left-0 right-0 z-50 flex flex-col px-[2.875rem] pb-[1.5625rem] text-white ipadAir:pb-[5.3125rem]">
              <p className="text-[2rem] font-medium leading-[2.4rem]">
                Expand Your Reach And Spotlight Talents With Us!
              </p>
              <p className="mb-6 mt-4 text-xl font-normal leading-8">
                Unlock the power of our platform! Whether you're a brand looking
                to amplify your reach or an influencer ready to showcase your
                talents, we've got tailored opportunities waiting for you.
                Choose your path and sign up today to start your journey with
                us. The spotlight is yours – let's make it shine!
              </p>
              <div>
                <div className="flex">
                  <Image
                    src="/svgs/auth-ellipse-1.svg"
                    alt="Auth image"
                    width={48}
                    height={48}
                    className="z-50 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-2.svg"
                    alt="Auth image"
                    width={48}
                    height={48}
                    className="relative right-[10px] z-40 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-3.svg"
                    alt="Auth image"
                    width={48}
                    height={48}
                    className="relative right-5 z-30 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-4.svg"
                    alt="Auth image"
                    width={48}
                    height={48}
                    className="relative right-[30px] z-20 h-12 w-12 rounded-full object-cover"
                  />
                  <Image
                    src="/svgs/auth-ellipse-5.svg"
                    alt="Auth image"
                    width={48}
                    height={48}
                    className="relative right-10 z-10 h-12 w-12 rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
