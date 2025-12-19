import React from 'react'
import { LiaHeadsetSolid } from "react-icons/lia";

const Navbar = () => {
    return (
        <div className='sticky top-0 z-50 bg-white/50'>
            <div className="w-full grid grid-cols-4 px-10 h-20 items-center shadow-md ">
                <div>
                    <p className='text-3xl font-bold'>REVISION IT</p>
                </div>
                <div className='flex justify-center col-span-2'>
                    <a href="">Home</a>
                    <a href="" className='mx-8'>About</a>
                    <a href="">Service</a>
                </div>
                <div className='flex justify-end py-2'>
                    <div className='bg-black rounded-md text-white px-4 py-3'>
                        <a className="flex items-center">
                            <LiaHeadsetSolid size={24} className='mr-2' /> Call Center
                        </a>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Navbar
