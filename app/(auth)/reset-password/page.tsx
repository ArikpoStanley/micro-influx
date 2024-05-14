import { Button } from "@/app/components/Button";
import { TextField } from "@/app/components/TextField";
import React from "react";

function page() {
  return (
    <div>
      <TextField/>  
      <Button label="Reset Password" />
    </div>
  );
}

export default page;
