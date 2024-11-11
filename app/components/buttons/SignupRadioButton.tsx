"use client";

type SignupRadioButtonProps = {
  title: string;
  description: string;
  name: string;
  onChange: (value: string) => void;
};

function SignupRadioButton({
  title,
  description,
  name,
  onChange,
}: SignupRadioButtonProps) {
  return (
    <div>
      <input
        id={title}
        type="radio"
        className="peer hidden"
        name={name}
        onChange={() => onChange(title)}
      />
      <label
        htmlFor={title}
        className="m-0 flex flex-col gap-[4px] hover:cursor-pointer"
      >
        <div className="radio-border flex h-28 items-center gap-6 rounded-lg p-4">
          <div className="flex h-[32px] w-[32px] flex-shrink-0 items-center justify-center overflow-hidden rounded-full border-[2px] border-primary">
            <span className="radio-indicator block h-[20px] w-[20px] rounded-full bg-primary"></span>
          </div>
          <div>
            <p className="text-[20px] font-medium leading-8 text-[#053559]">
              {title}
            </p>
            <p className="text-[14px] font-normal leading-6 text-navyBlueNormal">
              {description}
            </p>
          </div>
        </div>
      </label>
    </div>
  );
}

export default SignupRadioButton;
