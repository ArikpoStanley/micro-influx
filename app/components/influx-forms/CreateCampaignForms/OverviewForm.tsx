import { useState, ChangeEvent } from 'react';

import { Button } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { Heading } from "@/components/texts";
import Badge from "@/components/texts/Badge";
import { UploadIcon, ShiningBulb } from '@/helpers/svgs';

import FormSelect from "../FormSelect";

type OverviewFormProps = {
  onClick?: () => void;
};

function OverviewForm({ onClick }: OverviewFormProps) {

  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  // Function to handle file selection
  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; // Safely access the file
    if (file) {
      setSelectedFile(URL.createObjectURL(file)); // Create a URL for the selected file
    }
  };
  return (
    <form className="flex flex-col text-[#999999] w-full lg:w-[26.042vw] ">
      <div className="">
        <p className="font-medium "> Overview</p>
        <Heading className="py-2 text-[25px] font-medium">
          Let’s Start with a strong title and campaign type.
        </Heading>
        <p className="text-[14px] lg:text-[16px] font-normal text-[#595959]">
          This helps your job post stand out to the right candidates. it’s the
          first thing they’ll see, so make it count!
        </p>
      </div>

      <div className="mb-6 mt-6 flex flex-col gap-4">
      
      <div className=" ">
      <label htmlFor="file-upload" className="block text-[16px] font-medium text-[#053559] mb-2">
        Campaign Cover
      </label>

      <div
        onClick={() => document.getElementById('file-upload')?.click()}
        className="relative flex flex-col items-center justify-center w-full h-48 p-4 border-2 border-dashed border-[#595959] rounded-lg cursor-pointer hover:border-blue-500 hover:bg-gray-50">
        {/* If an image is selected, show a preview */}
        {selectedFile ? (
          <img
            src={selectedFile}
            alt="Selected file preview"
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <>
            <UploadIcon  />
            <p className="text-sm text-[#595959]mt-6">
              <span className="text-[#053559] text-[16px] font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-[16px] text-[#595959] mt-6">SVG, PNG, JPG or GIF (maximum of 5MB)</p>
          </>
        )}
      </div>

      {/* Hidden input for file upload */}
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
      />
    </div>
        <InputField
          label="Campaign Title*"
          placeholder="Enter your campaign title here"
        />

        <FormSelect
          label="Campaign Type*"
          placeholder="Enter your campaign title here"
          options={[]}
        />
      </div>
      <div className='flex mb-12 flex-row items-center justify-between bg-[#E7F5FF] p-1 rounded-[8px]'>
      <ShiningBulb />
      <Badge className="justify-between leading-[14px] text-start md:text-[14px] lg:text-[14px] text-[10px] font-medium px-0">
        We would match you with candidate that specialize in your Campaign
        category
      </Badge>
      </div>
      

      <Button onClick={onClick}>Next</Button>
    </form>
  );
}

export default OverviewForm;
