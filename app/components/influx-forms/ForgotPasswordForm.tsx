import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { CustomLink } from "@/components/texts";
import { ROUTES } from "@/routes";

function ForgotPasswordForm() {
  return (
    <form className="mb-[20px]">
      <div className="flex flex-col">
        <InputField
          label="Email*"
          required
          type="email"
          placeholder="Enter your email"
        />
      </div>
      <div className="mt-[40px] flex flex-col items-center gap-[16px] minDesktop:mt-[40px]">
        <Button className="text-whiteLight">Reset Password</Button>
        <div className="text-[14px]font-medium grid place-content-center">
          <CustomLink href={ROUTES.LOGIN}>Back to Log In</CustomLink>
        </div>
      </div>
    </form>
  );
}

export default ForgotPasswordForm;
