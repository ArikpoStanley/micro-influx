import ForgotPasswordForm from "@/components/influx-forms/ForgotPasswordForm";

function page() {
  return (
    <>
      <header className="mb-[40px] minDesktop:mb-[40px]">
        <p className="mb-[0.625rem] text-[1.125rem] font-medium text-primary minDesktop:text-[1.5rem]">
          Forgot Password
        </p>
        <p className="max-w-[31.25rem] text-[14px] font-normal leading-6 text-navyBlueNormal md:text-base minDesktop:text-[1.25rem] minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <ForgotPasswordForm />
    </>
  );
}

export default page;
