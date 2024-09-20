import React from "react";

import { Button, GoogleAuthButton } from "@/components/buttons";
import { InputField } from "@/components/inputs";
import { Heading } from "@/components/texts";

function page() {
  return (
    <main className="w-[40vw] gap-y-5 py-[100px]">
      <div>
        <Heading className="text-3xl">Component Design System</Heading>
        <p>This is the component design system for this project</p>
      </div>{" "}
      <br />
      <section className="w-[30vw]">
        <div className="flex flex-col">
          <Heading className="text-2xl">Inputs</Heading>
          <br />
          <InputField
            label="Label"
            hasError
            helperText="Custom error message"
          ></InputField>
        </div>
        <hr />

        <div className="flex flex-col gap-5">
          <Heading className="text-2xl">Buttons</Heading> <br />
          <GoogleAuthButton>Google Auth Button</GoogleAuthButton>
          <Button>Blue Variant</Button>
          <Button variant="white">White Variant</Button>
          <Button variant="pink">Pink Variant</Button>
          <Button variant="disabled">Disabled</Button>
        </div>
      </section>
    </main>
  );
}

export default page;
