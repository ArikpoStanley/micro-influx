import SearchBar, { SearchBarMobile } from "@/components/SearchBar";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import { hamburgerMenu } from "@/helpers/svgs";

export default function DashboardHeader() {
  return (
    <div className=''>
      <header className='hidden lg:flex justify-between items-center '>
        <h3 className='text-blueDarker text-[18px] font-medium'>Explore</h3>
        <SearchBar />
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className='px-4'>
        <div className='lg:hidden flex justify-between'>
          <div className='rounded-md bg-[url("/images/think.png")] bg-cover h-8 w-8'></div>
          <p className='text-base text-blueDarker font-medium'>Explore</p>
          <button>
            {hamburgerMenu()}
          </button>
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
