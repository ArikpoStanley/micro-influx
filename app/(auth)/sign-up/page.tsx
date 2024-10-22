import SignupAsForm from "@/components/influx-forms/SignupAsForm";

function page() {
  return (
    <>
      <header className="mb-[30px] md:mb-[50px]">
        <p className="max-w-[391px] text-base font-normal leading-8 text-navyBlueNormal md:text-xl">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;
