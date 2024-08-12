"use client"
import dynamic from 'next/dynamic';
import React, { useState } from 'react'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { FaTelegramPlane } from "react-icons/fa";
const DynamicQuill = dynamic(
    () => import('react-quill')
)

function RichTextEditor() {
    const [value, setValue] = useState('');
    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike', 'link', 'image', 'video', { 'list': 'bullet' }],
        ],
    }
    return (
        <div className='flex relative'>
            <DynamicQuill modules={modules} value={value} onChange={setValue} placeholder="Send a message" className="w-full border border-blueDarker placeholder:text-whiteDark rounded bg-white flex flex-col text-editor" />
            <FaTelegramPlane className='h-5 w-5 hover:cursor-pointer self-end text-blueDarker absolute right-[20px] bottom-2' />
        </div>
    )
}

export default RichTextEditor
