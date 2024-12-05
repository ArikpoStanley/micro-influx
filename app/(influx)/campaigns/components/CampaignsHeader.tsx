import HamburgerTrigger from "@/components/HamburgerTrigger";
import SearchBar, { SearchBarMobile } from "@/components/SearchBar";
import HeaderNotifBtns from "@/components/buttons/HeaderNotifBtns";
import { Heading } from "@/components/texts";

export default function CampaignsHeader() {
  return (
    <div>
      <header className="hidden justify-between minDesktop:flex">
        <Heading className="text-[18px] font-medium">Campaigns</Heading>
        <SearchBar />
        <HeaderNotifBtns />
      </header>

      {/* Mobile Header */}
      <header className="pr-1">
        <div className="flex justify-between minDesktop:hidden">
          <div className='h-8 w-8 rounded-md bg-[url("/images/think.png")] bg-cover'></div>
          <h3 className="font-medium text-primary">Campaigns</h3>
          {/* <HeaderNotifBtns /> */}
          <HamburgerTrigger />
        </div>
        <SearchBarMobile />
      </header>
    </div>
  );
}
