'use client'
import { Button } from '@/components/buttons'
import { Heading } from '@/components/texts'
import { createCampaignForms } from '@/data/appData'
import { OverviewForm, DeliverablesForm, ScopeForm, TargetAudienceForm, DescriptionForm } from '@/components/influx-forms/CreateCampaignForms'
import { useState } from 'react'

type FormType = "overview" | "description" | "scope" | "deliverables" | "targetAudience";


function CreateCampaign() {

    const [form, setForm] = useState<FormType>("overview")
    function overviewFormSubmit() {
        setForm('description')
    }
    function descriptionFormSubmit() {
        setForm('scope')
    }
    function scopeFormSubmit(){
        setForm('deliverables')
    }
    function deliverablesFormSubmit(){
        setForm('targetAudience')
    }
    function targetAudienceFormSubmit(){
        setForm('deliverables')
    }

    return (
        <main className='flex flex-col mt-10 mx-6'>
            {/* header */}
            <div className='flex justify-between w-full'>
                <div className='flex gap-2'>
                    <span className=''>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <path d="M15.25 25L6.25 16L15.25 7M7.5 16H25.75" stroke="#053559" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </span>
                    <Heading className='font-medium'>
                        Create a New Campaign
                    </Heading>
                </div>
                <div>
                    <Button variant='white'>Save to Draft</Button>
                </div>
            </div>
            {/* body */}
            <div className='flex bg-white rounded-2xl mt-4 shadow-cardShadow py-10 px-[100px] md:gap-[100px]'>
                <div className=''>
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
                        <DescriptionForm  onClick={descriptionFormSubmit}/>
                    )}
                    {form === 'scope' && (
                        <ScopeForm onClick={scopeFormSubmit} />
                    )}
                    {form === 'deliverables' && (
                        <DeliverablesForm  onClick={deliverablesFormSubmit}/>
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
