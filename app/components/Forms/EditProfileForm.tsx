import React, { useState } from 'react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormSubmitBtn from './FormSubmitBtn';

// 
export default function EditProfileForm() {
    return (
        <div>
            <div className='flex flex-col gap-2'>
            <h6 className='text-primary text-2xl font-medium mb-2'>Personal Information</h6>
                <div className='grid minDesktop:grid-cols-2 gap-2 minDesktop:gap-4'>
                    <FormInput {...{ label: "First Name", value: "Michael", name: "firstName" }} />
                    <FormInput {...{ label: "Last Name", value: "Adebayo", name: "lastName" }} />
                </div>
                <FormInput {...{ label: "Company", value: "Devhiet", name: "company" }}/>
                <FormInput {...{ label: "Position / Job Title", value: "Software Engineer", name: "role" }}/>
                <FormSelect {...{ label: "Country", options: [
                    { value: 'ng', label: 'Nigeria' },
                    { value: 'uk', label: 'United Kingdom' },
                    { value: 'esp', label: 'Spain' },
                ]}} />
            <h6 className='text-primary text-2xl font-medium mt-6 minDesktop:mt-10 mb-2'>Contact Information</h6>
            <FormInput {...{ label: "Email Address", value: "mikerock@email.com", name: "email" }}/>
            <FormInput {...{ label: "Phone Number", value: "+234 5852145", name: "tel" }}/>
            </div>
            <div className='mt-6 minDesktop:mt-10 minDesktop:flex-row flex-col flex gap-2 minDesktop:gap-4'>
                <FormSubmitBtn {...{label: 'Save Changes', type: "fill", onClick: () => console.log("Gigiddy")}} />
                <FormSubmitBtn {...{label: 'Cancel', type: "outline", onClick: () => console.log("Gigiddy")}} />
            </div>
        </div>
    )
}
