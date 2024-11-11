import Footer from "../components/Footer";
import Header from "../components/Header";
import { languages, legals } from "@/data/appData";
import { languageIcon } from "@/helpers/svgs";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <div className="max-w-screen mx-auto w-full minDesktop:max-w-[1440px]">
      <Header />
      <div className="px-4 pt-1 minDesktop:px-10 minDesktop:pt-6">
        {children}
        <Footer />
      </div>

    </div>


<div className=" flex md:flex-row flex-col items-start justify-between gap-y-10 bg-blueish lg:p-10 p-4 minDesktop:flex-row w-full">
<div className="">
  <div className="mb-2 flex items-center gap-2">
    {languageIcon()}
    <h6 className="text-primary midDesktop:text-xl">Choose Language</h6>
  </div>
  <div className="flex gap-8 font-thin xl:gap-10">
    {languages.map((language, idx) => (
      <button
        className={
          language.active ? "text-[#0D98FE]" : "text-[#999999]"
        }
        key={idx}
      >
        {language.name}
      </button>
    ))}
  </div>
</div>
<div className="">
  <h6 className="mb-4 text-primary midDesktop:text-xl">Legal</h6>
  <div className="flex gap-8 font-thin xl:gap-10">
    {legals.map((link, idx) => (
      <button className={"text-[#999999]"} key={idx}>
        {link.name}
      </button>
    ))}
  </div>
</div>
</div>
</>
  );
}
