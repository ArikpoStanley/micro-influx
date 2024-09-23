import Image from "next/image";

export default function EditProfileHeader() {
  return (
    <div className="">
      <div className="relative -mx-4 my-1 h-[130px] minDesktop:-ml-0 minDesktop:mb-2 minDesktop:mt-4 minDesktop:h-[175px]">
        <div className='m-0 h-full bg-[url("/images/profile-page-bg.png")] bg-cover minDesktop:rounded-t-xl'></div>
        <div className="absolute left-6 top-1/2 rounded-full border-4 border-white">
          <Image
            height={160}
            width={160}
            src="/images/olivia-dp.png"
            alt="Olivia Profile display"
            className="relative h-[100px] w-[100px] rounded-full minDesktop:h-[160px] minDesktop:w-[160px]"
          />
          <div className="absolute -right-0.5 bottom-5 h-[16px] w-[16px] rounded-full border-2 border-white bg-[#29B0A4] minDesktop:right-2" />
        </div>
      </div>
    </div>
  );
}
