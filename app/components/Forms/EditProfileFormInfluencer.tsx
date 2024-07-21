import React, { useEffect, useState } from 'react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormSubmitBtn from './FormSubmitBtn';
import CustomSelectLabel from './CustomSelectLabel';
import { SkillsSearchBar } from '../SearchBar';
import { closeMenu, downArrow, dropDownIcon, plusIcon, xIcon } from '@/helpers/svgs';
import { Button, Checkbox, Dropdown, Image, Input, Menu, MenuProps, Space } from 'antd';
import CustomCheckbox from './Checkbox';
import { DownOutlined, UserOutlined } from '@ant-design/icons';
import CheckboxList from './CheckboxList';
import FormTextArea from './FormTextArea';

const socialPlatforms = [
    { name: 'Instagram', rates: [], profile: '', noOfFollowers: '' },
    { name: 'Facebook', rates: [], profile: '', noOfFollowers: '' },
    { name: 'TikTok', rates: [], profile: '', noOfFollowers: '' },
    { name: 'Youtube', rates: [], profile: '', noOfFollowers: '' },
    { name: 'LinkedIn', rates: [], profile: '', noOfFollowers: '' },
    { name: 'X', rates: [], profile: '', noOfFollowers: '' },
    { name: 'Snapchat', rates: [], profile: '', noOfFollowers: '' },
    { name: 'Discord', rates: [], profile: '', noOfFollowers: '' },
    { name: 'Twitch', rates: [], profile: '', noOfFollowers: '' }
];

const demographics = [
    { label: 'Nigeria', audience: 1, imagePath: '/images/flags/nigeria.png' },
    { label: 'United Kingdom', audience: 1, imagePath: '/images/flags/uk.png' },
    { label: 'Spain', audience: 1, imagePath: "/images/flags/spain.png" },
];

export default function EditProfileFormInfluencer() {
    const [ personalInformation, setPersonalInformation ] = useState({
        firstName: '',
        lastName: '',
        influencerCategory: '',
        country: '',
        bio: '',
    });
    const [ accountDetails, setAccountDetails ] = useState({
        accountName: '',
        accountNumber: '',
        bankName: '',
    });
    const [selectedSkills, setSelectedSkills] = useState(['Photography', 'Videography', 'Live Stream', 'Podcasting', 'Storytelling']);
    const [selectedPlatforms, setSelectedPlatforms] = useState<any[]>([]);
    const [selectedDemographics, setSelectedDemographics] = useState<Record<string, any>[]>([]);
    const [previousCollaborations, setPreviousCollaborations] = useState<any[]>([]);
    const [currentCollaboration, setCurrentCollaboration] = useState({ title: '', link: '' });
    const [newRate, setNewRate] = useState<any>({name: '', rate: ''});
    
    console.log(selectedDemographics);
    return (
        <div>
            <div className='flex flex-col gap-2'>
                <h6 className='text-primary text-base text-fold:xl minDesktop:text-2xl font-medium mb-2'>Personal Information</h6>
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
                <div className='grid minDesktop:grid-cols-2 gap-2 minDesktop:gap-4'>
                    <FormInput {
                        ...{ 
                            label: "influencerCategory",
                            value: personalInformation.influencerCategory,
                            name: "influencerCategory",
                            onChange: (e => setPersonalInformation({ ...personalInformation, influencerCategory: e.target.value, }))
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
                </div>
                <FormTextArea {
                    ...{
                        label: "My Bio",
                        name: 'bio',
                        value: personalInformation.bio,
                        rows: 4,
                        placeholder: 'Tell us about yourself',
                        onChange: (e => setPersonalInformation({ ...personalInformation, bio: e.target.value, }))
                    }}
                />
                {/* <div>
                    <p className='font-medium text-primary mb-2'>Bio</p>
                    <p className='text-[13px] px-3 py-4 border rounded-lg'>Venenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. VenenatiVenenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. VenenatiVenenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. VenenatiVenenatis praesent l ectus mauris tu rpis consequat. Venenatis mauris justo scelerisque donec venenatis volutpat. Venenati</p>
                </div> */}

                <h6 className='text-primary text-base text-fold:xl minDesktop:text-2xl font-medium mt-6 minDesktop:mt-8 mb-2'>Account Details</h6>
                <FormInput {
                    ...{ 
                            label: "Account Name",
                            value: accountDetails.accountName,
                            name: "accountName",
                            onChange: (e => setAccountDetails({ ...accountDetails, accountName: e.target.value, }))
                    }} />
                <FormInput {
                    ...{ 
                            label: "Account Number",
                            value: accountDetails.accountNumber,
                            name: "accountNumber",
                            onChange: (e => setAccountDetails({ ...accountDetails, accountNumber: e.target.value, }))
                    }} />
                <FormSelect {
                        ...{
                            label: "Bank Name",
                            options: [
                                { value: 'gtb bank', label: (<CustomSelectLabel {...{ label: "Guaranty Trust Bank", imagePath: "/images/banks/gtb.png" }} />) },
                                { value: 'zenith bank', label: (<CustomSelectLabel {...{ label: "Zenith Bank", imagePath: "/images/banks/zenith.png" }} />) },
                                { value: 'uba', label: (<CustomSelectLabel {...{ label: "UBA", imagePath: "/images/banks/uba.png" }} />) },
                            ],
                            placeholder: 'Select Bank',
                            onChange: (value => setAccountDetails({ ...accountDetails, bankName: value, }))
                    }} />

                <h6 className='text-primary text-base text-fold:xl minDesktop:text-2xl font-medium mt-6 minDesktop:mt-8 mb-2'>Skills</h6>
                <SkillsSearchBar placeholder='Enter preferred skill' />
                <p className='text-[13px] font-medium'>Selected Skills</p>
                <div className='flex gap-2 flex-wrap'>
                    {selectedSkills.map((skill, index) => (
                        <div key={index} className='flex items-center gap-2 rounded-lg px-2 py-1 border border-primary'>
                            <p className='font-medium text-primary text-[13px]'>{skill}</p>
                            <button onClick={() => setSelectedSkills(selectedSkills.filter(item => item !== skill))} className='p-1 text-[#053559]'>{xIcon()}</button>
                        </div>
                    ))}
                </div>

                <h6 className='text-primary text-base text-fold:xl minDesktop:text-2xl font-medium mt-6 minDesktop:mt-8 mb-2'>Active Accounts</h6>
                <p className='text-[13px] font-medium'>Select your Active Accounts</p>
                <div className='flex gap-2 flex-wrap'>
                    {socialPlatforms.map((platform, index) => (
                        <button onClick={() => {
                            if (selectedPlatforms.includes(platform)) {
                                setSelectedPlatforms(selectedPlatforms.filter(item => item !== platform));
                            } else {
                                setSelectedPlatforms([...selectedPlatforms, platform]);
                            }
                        }} key={index} className={`flex items-center gap-2 rounded-lg px-2 py-1 border ${selectedPlatforms.includes(platform) ? 'bg-[#DBF0FF] border-primary' : ''}`}>
                            <Image src={`/images/socials/${platform.name}.png`} alt={platform.name + ' logo'} className='p-1' preview={false} />
                            <p className='font-medium text-primary text-[13px]'>{platform.name}</p>
                        </button>
                    ))}
                </div>

                <div>{selectedPlatforms.map((platform, index) => {
                    return (
                        <div key={index} className='mt-6 border-b pb-3'>
                            <div className='flex items-center gap-2'>
                                <Image src={`/images/socials/${platform.name}.png`} alt={platform.name + ' logo'} className='p-1' preview={false} />
                                <p className='font-semibold text-primary text-[20px]'>{platform.name}</p>
                            </div>
                            <div className='minDesktop:grid grid-cols-3 gap-2'>
                                <div className='col-span-2'>
                                    <FormInput {
                                        ...{ 
                                            value: platform.profile,
                                            name: "link",
                                            placeholder: `Enter your ${platform.name} Profile URL here` ,
                                            onChange: (e => {
                                                platform.profile = e.target.value;
                                                setSelectedPlatforms([...selectedPlatforms]);
                                            })
                                        }}
                                    />
                                </div>
                                <FormInput {
                                    ...{ 
                                        value: platform.noOfFollowers,
                                        name: "noOfFollowers",
                                        placeholder: `No. of Followers` ,
                                        onChange: (e => {
                                            platform.noOfFollowers = e.target.value;
                                            setSelectedPlatforms([...selectedPlatforms]);
                                        })
                                    }}
                                />

                            </div>
                            <CheckboxList
                                options={demographics}
                                label='Select Audience&apos;s Demographics'
                                itemTitle='Countries'
                                selectedItems={selectedDemographics}
                                setSelectedItems={setSelectedDemographics}
                            />
                        </div>
                    );
                })}</div>

                <div className='flex items-center justify-between text-primary mt-6 minDesktop:mt-8 mb-2'>
                    <h6 className='text-base text-fold:xl minDesktop:text-2xl font-medium'>Previous Collaborations</h6>
                    <p>{previousCollaborations.length} link(s) added</p>
                </div>
                <FormInput {
                    ...{
                        value: currentCollaboration.title,
                        name: "title",
                        placeholder: "Collaboration Title",
                        onChange: (e => setCurrentCollaboration({ ...currentCollaboration, title: e.target.value })),
                }} />
                <FormInput {
                    ...{
                        value: currentCollaboration.link,
                        name: "link",
                        placeholder: "Collaboration Link",
                        onChange: (e => setCurrentCollaboration({ ...currentCollaboration, link: e.target.value })),
                    }}
                />
                <div className='flex gap-2 flex-wrap'>
                    {previousCollaborations.map((collaboration, index) => (
                        <div key={index} className='flex items-center gap-2 rounded-lg px-2 py-1 border border-primary'>
                            <p className='font-medium text-primary text-[13px]'>{collaboration.title}</p>
                            <button onClick={() => setPreviousCollaborations(previousCollaborations.filter(item => item !== collaboration))} className='p-1 text-[#053559]'>{xIcon()}</button>
                        </div>
                    ))}
                </div>
                <button onClick={() => {
                    setPreviousCollaborations([...previousCollaborations, currentCollaboration]);
                    setCurrentCollaboration({ title: '', link: '' });
                }} className='bg-primary text-white py-2 rounded-lg mt-2'>Save Collaboration</button>
            </div>

            <div className='flex items-center justify-between text-primary mt-6 minDesktop:mt-8 mb-2'>
                <h6 className='text-base text-fold:xl minDesktop:text-2xl font-medium'>Rate Card</h6>
                <p>{selectedPlatforms.length} account(s) selected</p>
            </div>
            <div className='flex gap-2 flex-wrap'>
                {socialPlatforms.map((platform, index) => (
                    <button onClick={() => {
                        if (selectedPlatforms.includes(platform)) {
                            setSelectedPlatforms(selectedPlatforms.filter(item => item !== platform));
                        } else {
                            setSelectedPlatforms([...selectedPlatforms, platform]);
                        }
                    }} key={index} className={`flex items-center gap-2 rounded-lg px-2 py-1 border ${selectedPlatforms.includes(platform) ? 'bg-[#DBF0FF] border-primary' : ''}`}>
                        <Image src={`/images/socials/${platform.name}.png`} alt={platform.name + ' logo'} className='p-1' preview={false} />
                        <p className='font-medium text-primary text-[13px]'>{platform.name}</p>
                    </button>
                ))}
            </div>

            <div>{selectedPlatforms.map((platform: any, index: number) => {
                return (
                    <div key={index} className='mt-6 border-b pb-3'>
                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-2'>
                                <Image src={`/images/socials/${platform.name}.png`} alt={platform.name + ' logo'} className='p-1' preview={false} />
                                <p className='font-semibold text-primary text-[20px]'>{platform.name}</p>
                            </div>
                            <button
                                onClick={() => {
                                    if (newRate.rate.length > 0) {
                                        platform.rates.push(newRate.rate);
                                        setNewRate({name: platform.name, rate: ''});
                                    }
                                }}
                                className='text-white bg-primary p-1 rounded'>{plusIcon()}</button>
                        </div>
                        <div className=''>
                            {platform.rates.map((rate: any, index: number) => {
                                return (
                                    <div className='border border-primary rounded-lg p-3 text-primary mt-3' key={index}>{rate}</div>
                                )
                            })}

                            <FormInput {
                                ...{
                                    value: newRate.name === platform.name ? newRate.rate : '',
                                    name: "rate",
                                    placeholder: `Task Description {$750}`,
                                    onChange: (e => setNewRate({name: platform.name, rate: e.target.value}))
                                }
                            } />
                        </div>
                    </div>
                );
            })}</div>

            <div className='mt-6 minDesktop:mt-8 minDesktop:flex-row flex-col flex gap-2 minDesktop:gap-4'>
                <FormSubmitBtn {...{ label: 'Save Changes', type: "fill", onClick: () => console.log({
                        ...personalInformation,
                        ...accountDetails,
                        skills: selectedSkills,
                        socialAccounts: selectedPlatforms,
                        audienceDemographics: selectedDemographics,
                        previousCollaborations,
                }) }} />
                <FormSubmitBtn {...{ label: 'Cancel', type: "outline", onClick: () => console.log("Gigiddy") }} />
            </div>


        </div>
    )
}