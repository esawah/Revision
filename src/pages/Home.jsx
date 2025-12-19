import React from 'react'
import Ebg from '../assets/images/bg-L1.svg'
import Card from '../components/common/Card'
import { FaCar, FaTshirt, FaHandshake } from "react-icons/fa"
import { FaLaptopMedical } from "react-icons/fa";
const Home = () => {
    return (
        <div >
            <div style={{ backgroundImage: `url(${Ebg})` }} className='bg-cover bg-center h-screen grid grid-cols-2'>
                <div className='flex flex-col justify-center px-20' >
                    <p className='text-5xl font-bold'>
                        Present to Provide the <span className='text-blue-600'>Best</span> Repair Services, <span className='text-blue-600'>Fast</span> and <span className='text-blue-600'>Trusted</span>, for All Your Problems

                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere. Accusamus voluptate deserunt at quaerat nisi odit, doloremque eum qui voluptatibus perferendis placeat ea beatae consectetur accusantium.
                    </p>
                </div>
            </div>
            <div className='w-full h-full bg-blue-500 grid grid-cols-4 p-8'>
                <div className='flex flex-col justify-center items-center text-white'>
                    <p className='text-7xl font-bold'>900+</p>
                    <p className='text-2xl font-bold'>Successfully Repaired</p>
                </div>
                <div className='flex flex-col justify-center items-center text-white'>
                    <p className='text-7xl font-bold'>267+</p>
                    <p className='text-2xl font-bold'>customers believe</p>
                </div>
                <div className='flex flex-col justify-center items-center text-white'>
                    <p className='text-7xl font-bold'>15+</p>
                    <p className='text-2xl font-bold'>skilled workforce</p>
                </div>
                <div className='flex flex-col justify-center items-center text-white'>
                    <p className='text-7xl font-bold'>100+</p>
                    <p className='text-2xl font-bold'>Lorem, ipsum dolor.</p>
                </div>
            </div>
            <div className='h-screen p-20'>
                <p className='text-4xl font-bold text-center'>Our Services</p>
                <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus natus est iusto obcaecati maxime consequuntur, pariatur sequi numquam dolores totam, aliquam error quis nostrum. Mollitia doloribus recusandae, cum aperiam beatae debitis quos odit cumque autem illum, alias, odio quo esse.</p>
                <section className='grid grid-cols-4 gap-6 mt-15'>
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                    <Card
                        icon={<FaLaptopMedical size={40} />}
                        title="Laptop not turning on"
                        decription=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero obcaecati placeat rerum facere."
                    />
                </section>
            </div>
            <div className='h-screen'>
                <p className='text-4xl font-bold'>Why Choose Us</p>
            </div>
        </div>
    )
}

export default Home
