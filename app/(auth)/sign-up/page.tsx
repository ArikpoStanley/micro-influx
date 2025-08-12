import SignupAsForm from "@/components/influx-forms/SignupAsForm";

function page() {
  return (
    <>
      <header className="mb-[1.875rem] md:mb-[3.125rem]">
        <p className="max-w-[31.25rem] text-[14px] font-normal leading-6 text-navyBlueNormal md:text-base minDesktop:text-[1.25rem] minDesktop:leading-8">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;
