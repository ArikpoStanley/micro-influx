"use client";

type DeactivateDeleteAccountRadioButton = {
  title: string;
  description: string;
  name: string;
  onChange: (value: string) => void;
};

function DeactivateDeleteAccountRadioButton({
  title,
  description,
  name,
  onChange,
}: DeactivateDeleteAccountRadioButton) {
  return (
    <div className="min-h-max rounded-[0.5rem] border border-whiteDark p-4">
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
        <div className="flex h-max items-center gap-6 rounded-lg">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[20px] font-medium leading-8 text-[#053559]">
                {title}
              </p>
              <div className="flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center overflow-hidden rounded-full border-[2px] border-primary">
                <span className="radio-indicator block h-[10px] w-[10px] rounded-full bg-primary"></span>
              </div>
            </div>

            <p className="pr-3 text-[0.875rem] font-normal leading-6 text-whiteDarker">
              {description}
            </p>
          </div>
        </div>
      </label>
    </div>
  );
}

export default DeactivateDeleteAccountRadioButton;
