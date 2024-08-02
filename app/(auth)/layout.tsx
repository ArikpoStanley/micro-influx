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
                <main className="min-h-screen w-full justify-between grid md:grid-cols-2">
                    <div className="md:px-20 px-4 py-[56px] bg-white">
                        {children}
                    </div>
                    <div className=" md:flex flex-col hidden relative">
                        <Image
                            src="/images/auth-image.png"
                            alt="Auth image"
                            width={500}
                            height={500}
                            className="h-screen w-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 h-full bg-black opacity-50"></div>
                        <div className="flex flex-col z-50 absolute left-0 right-0 bottom-0 text-white px-[46px]">
                            <p className="text-[49px] font-medium">Expand Your Reach And Spotlight Talents With Us!</p>
                            <p className="text-[20px] font-normal pt-4 pb-6">Unlock the power of our platform! Whether you're a brand looking to amplify your reach or an influencer ready to showcase your talents, we've got tailored opportunities waiting for you. Choose your path and sign up today to start your journey with us. The spotlight is yours – let's make it shine!</p>
                            <div>
                            </div>
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
