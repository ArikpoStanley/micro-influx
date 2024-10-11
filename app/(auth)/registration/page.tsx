
import SignupAsForm from "@/components/influx-forms/SignupAsForm";
import Logo from "@/components/logo";

function page() {
  return (
    <>
      <header className="mb-[50px]">
        <Logo />
        <p className="max-w-[391px] font-normal text-navyBlueNormal text-sm md:text-xl">
          Join us today! Brands, amplify your reach; Influencers, showcase your
          talents. Sign up now and tailor your experience with us!
        </p>
      </header>
      <SignupAsForm />
    </>
  );
}

export default page;
