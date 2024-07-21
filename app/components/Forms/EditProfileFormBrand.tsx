import React, { useState } from 'react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormSubmitBtn from './FormSubmitBtn';
import CustomSelectLabel from './CustomSelectLabel';

export default function EditProfileFormBrand() {
    const [ personalInformation, setPersonalInformation ] = useState({
        firstName: '',
        lastName: '',
        company: '',
        country: '',
        position: '',
    });
    const [ contactInformation, setContactInformation ] = useState({
        email: '',
        phoneNumber: '',
    });

    return (
        <div>
            <div className='flex flex-col gap-2'>
            <h6 className='text-primary text-2xl font-medium mb-2'>Personal Information</h6>
                <div className='grid minDesktop:grid-cols-2 gap-2 minDesktop:gap-4'>
                    <FormInput {
                        ...{ 
                            label: "First Name",
                            value: personalInformation.firstName,
                            name: "firstName",
                            onChange: (e => setPersonalInformation({ ...personalInformation, firstName: e.target.value, }))
                        }}
                    />
                    <FormInput {
                        ...{ 
                            label: "Last Name",
                            value: personalInformation.lastName,
                            name: "lastName",
                            onChange: (e => setPersonalInformation({ ...personalInformation, lastName: e.target.value, }))
                        }}
                    />
                </div>
                <FormInput {
                        ...{ 
                            label: "Company",
                            value: personalInformation.company,
                            name: "company",
                            onChange: (e => setPersonalInformation({ ...personalInformation, company: e.target.value, }))
                        }}
                    />
                <FormInput {
                        ...{ 
                            label: "Position / Job Title",
                            value: personalInformation.position,
                            name: "position",
                            onChange: (e => setPersonalInformation({ ...personalInformation, position: e.target.value, }))
                        }}
                    />
                <FormSelect {
                    ...{
                        label: "Country",
                        options: [
                            { value: 'ng', label: (<CustomSelectLabel {...{ label: "Nigeria", imagePath: "/images/flags/nigeria.png" }} />) },
                            { value: 'uk', label: (<CustomSelectLabel {...{ label: "United Kingdom", imagePath: "/images/flags/uk.png" }} />) },
                            { value: 'esp', label: (<CustomSelectLabel {...{ label: "Spain", imagePath: "/images/flags/spain.png" }} />) },
                        ],
                        placeholder: 'Select Country',
                        onChange: (value => setPersonalInformation({ ...personalInformation, country: value, }))
                    }} />
                
            <h6 className='text-primary text-2xl font-medium mt-6 minDesktop:mt-10 mb-2'>Contact Information</h6>
            <FormInput {
                ...{ 
                    label: "Email Address",
                    value: contactInformation.email,
                    name: "email",
                    onChange: (e => setContactInformation({ ...contactInformation, email: e.target.value, }))
                }}
            />
            <FormInput {
                ...{ 
                    label: "Phone Number",
                    value: contactInformation.phoneNumber,
                    name: "phoneNumber",
                    onChange: (e => setContactInformation({ ...contactInformation, phoneNumber: e.target.value, }))
                }}
            />
            </div>
            <div className='mt-6 minDesktop:mt-10 minDesktop:flex-row flex-col flex gap-2 minDesktop:gap-4'>
                <FormSubmitBtn {...{label: 'Save Changes', type: "fill", onClick: () => console.log({
                    ...personalInformation,
                    ...contactInformation,
                })}} />
                <FormSubmitBtn {...{label: 'Cancel', type: "outline", onClick: () => console.log("Gigiddy")}} />
            </div>
        </div>
    )
}
