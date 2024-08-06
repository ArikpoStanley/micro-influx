import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className='mx-auto w-full max-w-screen minDesktop:max-w-[1440px]'>
      <div className="pt-1 minDesktop:pt-6 px-4 minDesktop:px-10">
        <Header />
        {children}
        <Footer />
      </div>
    </div>
  );
}
