
import ResetPasswordForm from "@/components/influx-forms/ResetPasswordForm";

function page() {
  return (
    <>
      <div className="flex flex-col gap-10">
        <header className="flex flex-col gap-2">
          <p className="font-primary text-[18px] font-semibold text-blueDarker">
            Reset Password
          </p>
          <p className="max-w-[391px] text-sm font-normal text-navyBlueNormal md:text-xl">
            Lorem ipsum dolor sit amet consectetur. Hendrerit senectus eget
            rhoncus neque tortor euismod in sed.
          </p>
        </header>
        <ResetPasswordForm />
      </div>
    </>
  );
}

export default page;
