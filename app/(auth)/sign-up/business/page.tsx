import SignUpForm from "@/components/influx-forms/SignUpForm";

function page() {
  return (
    <div className="py-10">
      <header className="mb-[1.5rem] md:mb-[2.5rem]">
        <p className="mb-[0.5rem] text-[1.125rem] font-medium leading-[1.35rem] text-blueDarker md:mb-[0.625rem] md:text-[1.5rem] md:leading-[1.8rem]">
          Sign Up
        </p>
        <p className="max-w-[31.25rem] text-[14px] font-normal leading-6 text-navyBlueNormal md:text-base minDesktop:text-[1.25rem] minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <SignUpForm company />
    </div>
  );
}

export default page;
