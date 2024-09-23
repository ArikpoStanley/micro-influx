import Footer from "../components/Footer";
import Header from "../components/Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="max-w-screen mx-auto w-full minDesktop:max-w-[1440px]">
      <Header />
      <div className="px-4 pt-1 minDesktop:px-10 minDesktop:pt-6">
        {children}
        <Footer />
      </div>
    </div>
  );
}
