'use client'
import { Button } from '@/components/buttons'
import { Heading } from '@/components/texts'
import { createCampaignForms } from '@/data/appData'
import { OverviewForm, DeliverablesForm, ScopeForm, TargetAudienceForm, DescriptionForm } from '@/components/influx-forms/CreateCampaignForms'
import { useState } from 'react'
import { LuArrowLeft } from "react-icons/lu";
import { LuMenu } from "react-icons/lu";


type FormType = "overview" | "description" | "scope" | "deliverables" | "targetAudience";


function CreateCampaign() {

    const [form, setForm] = useState<FormType>("overview")
    function overviewFormSubmit() {
        setForm('description')
    }
    function descriptionFormSubmit() {
        setForm('scope')
    }
    function scopeFormSubmit() {
        setForm('deliverables')
    }
    function deliverablesFormSubmit() {
        setForm('targetAudience')
    }
    function targetAudienceFormSubmit() {
        setForm('deliverables')
    }

    return (
        <main className='flex flex-col md:mt-10 md:mx-6'>
            {/* header */}
            <div className='flex justify-between items-center w-full'>
                <div className='flex gap-2'>
                    <LuArrowLeft className='size-6 md:size-8 text-blueDarker' />
                    <Heading className='font-medium text-base md:text-2xl'>
                        Create a New Campaign
                    </Heading>
                </div>
                <div className=''>
                    <Button variant='white' className='md:block hidden'>Save to Draft</Button>
                    <LuMenu className='md:hidden block size-4 text-blueDarker font-bold' />
                </div>
            </div> 
            {/* body */}
            <div className='bg-white md:rounded-2xl mt-4 md:shadow-cardShadow py-4 px-4 md:px-[100px] md:gap-[100px] md:flex '>
                <div className='hidden md:flex md:flex-col'>
                    {createCampaignForms.map((createCampaignForm, idx) => (
                        <div key={idx} className='flex items-center gap-4 mb-8'>
                            <span className='grid place-items-center rounded-full border-2 border-blueDarker size-10'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <path d="M4 20.0001V17.4801L17.875 3.58008L20.415 6.14308L6.52 20.0001H4ZM17.504 7.58808L19 6.11208L17.888 5.00008L16.412 6.49608L17.504 7.58808Z" fill="#053559" />
                                </svg>
                            </span>
                            <p className={`${createCampaignForm.number === 1 ? 'text-blueDarker' : 'text-whiteDark'} text-base font-medium`}> {createCampaignForm.name} </p>
                        </div>
                    ))}
                </div>
                <form>
                    {form === 'overview' && (
                        <OverviewForm onClick={overviewFormSubmit} />
                    )}
                    {form === 'description' && (
                        <DescriptionForm onClick={descriptionFormSubmit} />
                    )}
                    {form === 'scope' && (
                        <ScopeForm onClick={scopeFormSubmit} />
                    )}
                    {form === 'deliverables' && (
                        <DeliverablesForm onClick={deliverablesFormSubmit} />
                    )}
                    {form === 'targetAudience' && (
                        <TargetAudienceForm onClick={targetAudienceFormSubmit} />
                    )}
                </form>
            </div>
        </main>
    )
}

export default CreateCampaign
