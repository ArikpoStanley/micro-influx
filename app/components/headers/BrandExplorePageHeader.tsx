import SearchBar, { SearchBarMobile } from "@/components/SearchBar";
// import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import { hamburgerMenu,} from "@/helpers/svgs";

export default function DashboardHeader() {
  return (
    <div className="">
      <header className="hidden items-center justify-between lg:flex">
        <h3 className="text-[18px] font-medium text-blueDarker">Explore</h3>
        <SearchBar />
        {/* <HeaderNotifBtns /> */}
        <button>{hamburgerMenu()}</button>
      </header>

      {/* Mobile Header */}
      <header className="px-4">
        <div className="flex justify-between lg:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <p className="text-base font-medium text-blueDarker">Explore</p>
          <button>{hamburgerMenu()}</button>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
