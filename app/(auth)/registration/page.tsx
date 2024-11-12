import SignupAsForm from "@/components/influx-forms/SignupAsForm";
import Logo from "@/components/logo";

function page() {
  return (
    <>
      <header className="mb-[1.5rem] md:mb-[2.5rem]">
        <Logo />
        <p className="max-w-[31.25rem] text-sm font-normal text-navyBlueNormal md:text-xl">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;
