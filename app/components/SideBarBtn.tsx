import React from 'react'
import { SideButtonProps } from '../types'

export default function SideBarBtn({options}: {options: SideButtonProps}) {
    console.log(typeof options.name)
    return (
        <button>{options?.name}</button>
    )
}
