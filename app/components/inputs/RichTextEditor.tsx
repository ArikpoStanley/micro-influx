import React, { useState } from 'react'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';



function RichTextEditor() {
    const [value, setValue] = useState('');
    return (
        <div>
            <ReactQuill value={value} onChange={setValue} placeholder="Send a message" className="w-full border border-blueDarker placeholder:text-whiteDark rounded bg-white" />
        </div>
    )
}

export default RichTextEditor