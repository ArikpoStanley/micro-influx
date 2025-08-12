import ResetPasswordForm from "@/components/influx-forms/ResetPasswordForm";

function page() {
  return (
    <>
      <header className="mb-[1.5rem] md:mb-[2.5rem]">
        <p className="mb-[0.625rem] text-[1.125rem] font-medium text-primary minDesktop:text-[1.5rem]">
          Reset Password
        </p>
        <p className="max-w-[31.25rem] text-[14px] font-normal leading-6 text-navyBlueNormal md:text-base minDesktop:text-[1.25rem] minDesktop:leading-8">
          Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
          rhoncus neque tortor euismod in sed.
        </p>
      </header>
      <ResetPasswordForm />
    </>
  );
}

export default page;
