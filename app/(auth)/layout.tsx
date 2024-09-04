/* eslint-disable react/no-unescaped-entities */
import { Inter } from "next/font/google";
import Image from "next/image";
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
                <main className="min-h-screen w-full justify-between grid grid-cols-1 md:grid-cols-2">
                    <div className="md:px-20 px-4 py-[56px] w-full md:grid md:place-content-center">
                        {children}
                    </div>
                    <div className=" md:flex flex-col hidden relative">
                        <Image
                            src="/images/auth-image.png"
                            alt="Auth image"
                            width={500}
                            height={700}
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 h-full bg-auth-sidebar-gradient"></div>
                        <div className="flex flex-col z-50 absolute left-0 right-0 bottom-0 text-white px-[46px]">
                            <p className="text-[32px] font-medium">Expand Your Reach And Spotlight Talents With Us!</p>
                            <p className="text-xl font-normal mb-6 mt-4">Unlock the power of our platform! Whether you're a brand looking to amplify your reach or an influencer ready to showcase your talents, we've got tailored opportunities waiting for you. Choose your path and sign up today to start your journey with us. The spotlight is yours – let's make it shine!</p>
                            <div className="mb-[85px]">
                                <div className="flex">
                                    <Image
                                        src="/svgs/auth-ellipse-1.svg"
                                        alt="Auth image"
                                        width={50}
                                        height={50}
                                        className="h-12 w-12 rounded-full object-cover z-50"
                                    />
                                    <Image
                                        src="/svgs/auth-ellipse-2.svg"
                                        alt="Auth image"
                                        width={50}
                                        height={50}
                                        className="h-12 w-12 rounded-full object-cover relative right-[10px] z-40"
                                    />
                                    <Image
                                        src="/svgs/auth-ellipse-3.svg"
                                        alt="Auth image"
                                        width={50}
                                        height={50}
                                        className="h-12 w-12 rounded-full object-cover relative right-5 z-30"
                                    />
                                    <Image
                                        src="/svgs/auth-ellipse-4.svg"
                                        alt="Auth image"
                                        width={50}
                                        height={50}
                                        className="h-12 w-12 rounded-full object-cover relative right-[30px] z-20"
                                    />
                                    <Image
                                        src="/svgs/auth-ellipse-5.svg"
                                        alt="Auth image"
                                        width={50}
                                        height={50}
                                        className="h-12 w-12 rounded-full object-cover relative right-10 z-10"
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
