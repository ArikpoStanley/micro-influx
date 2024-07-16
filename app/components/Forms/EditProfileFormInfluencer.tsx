import React, { useState } from 'react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormSubmitBtn from './FormSubmitBtn';
import CustomSelectLabel from './CustomSelectLabel';

export default function EditProfileFormInfluencer() {
    return (
        <div>
            <div className='flex flex-col gap-2'>
                <h6 className='text-primary text-2xl font-medium mb-2'>Personal Information</h6>
                <div className='grid minDesktop:grid-cols-2 gap-2 minDesktop:gap-4'>
                    <FormInput {...{ label: "First Name", value: "Michael", name: "firstName" }} />
                    <FormInput {...{ label: "Last Name", value: "Adebayo", name: "lastName" }} />
                </div>
                <div className='grid minDesktop:grid-cols-2 gap-2 minDesktop:gap-4'>
                    <FormInput {...{ label: "First Name", value: "Michael", name: "firstName" }} />
                    <FormSelect {...{
                        label: "Country", options: [
                            { value: 'ng', label: (<CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />) },
                            { value: 'uk', label: (<CustomSelectLabel {...{ label: "United Kingdom", imagePath: "/images/flags/uk.png" }} />) },
                            { value: 'esp', label: (<CustomSelectLabel {...{ label: "Spain", imagePath: "/images/flags/spain.png" }} />) },
                        ]
                    }} />
                </div>
                <div>
                    <p className='font-medium text-primary mb-2'>Bio</p>
                    <p className='text-[13px] px-3 py-4 border rounded-lg'>Venenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. VenenatiVenenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. VenenatiVenenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. VenenatiVenenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. Venenati</p>
                </div>
                {/* <FormInput {...{ label: "Company", value: "Devhiet", name: "company" }}/>
                <FormInput {...{ label: "Position / Job Title", value: "Software Engineer", name: "role" }}/> */}
                <h6 className='text-primary text-2xl font-medium mt-6 minDesktop:mt-10 mb-2'>Account Details</h6>
                <FormInput {...{ label: "Account Name", value: "mikerock@email.com", name: "email" }} />
                <FormInput {...{ label: "Account Number", value: "+234 5852145", name: "tel" }} />
                <FormSelect {...{
                    label: "Bank Name", options: [
                        { value: 'gtb bank', label: (<CustomSelectLabel {...{ label: "Guaranty Trust Bank", imagePath: "/images/banks/gtb.png" }} />) },
                        { value: 'zenith bank', label: (<CustomSelectLabel {...{ label: "Zenith Bank", imagePath: "/images/banks/zenith.png" }} />) },
                        { value: 'uba', label: (<CustomSelectLabel {...{ label: "UBA", imagePath: "/images/banks/uba.png" }} />) },
                    ]
                }} />
            </div>
            <div className='mt-6 minDesktop:mt-10 minDesktop:flex-row flex-col flex gap-2 minDesktop:gap-4'>
                <FormSubmitBtn {...{ label: 'Save Changes', type: "fill", onClick: () => console.log("Gigiddy") }} />
                <FormSubmitBtn {...{ label: 'Cancel', type: "outline", onClick: () => console.log("Gigiddy") }} />
            </div>
        </div>
    )
}
