"use client"
import dynamic from 'next/dynamic';
import React, { useState } from 'react'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
const DynamicQuill = dynamic(
    ()=> import('react-quill')
)

function RichTextEditor() {
    const [value, setValue] = useState('');
    const modules = {
        toolbar: [
            ['bold', 'italic', 'underline', 'strike', 'link', 'image', 'video', { 'list': 'bullet' }],
        ],
    }
    return (
        <DynamicQuill modules={modules} value={value} onChange={setValue} placeholder="Send a message" className="w-full border border-primary placeholder:text-whiteDark rounded bg-white flex flex-col text-editor" />
    )
}

export default RichTextEditor
