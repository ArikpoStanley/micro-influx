import SignupAsForm from "@/components/influx-forms/SignupAsForm";

function page() {
  return (
    <>
      <header className="mb-[1.875rem] md:mb-[3.125rem]">
        <p className="max-w-[24.4375rem] text-sm font-normal leading-[1.4rem] text-navyBlueNormal md:text-xl md:leading-8">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;
