import React from 'react'
import { FaFacebook, FaLinkedin, FaLocationDot, FaPhone, FaYoutube } from "react-icons/fa6";
import { SlEnvolope } from "react-icons/sl";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <>
    <div className='md:grid grid-cols-3 ps-6 bg-blue-950'>
        <div>
            <div>
                <h2 className='text-xl font-bold mt-10 ms-10 text-yellow-300'>Learn Flex</h2>
                <p className='ms-10 text-white'>smart Learning solutions</p>
            </div>
            <div className='mt-5 ms-10'>
                <p className='mb-2 text-white'> <FaLocationDot className='text-yellow-300'/> Carnival Infopark Phase 1</p>
                <p className='mb-2 text-white'> <SlEnvolope className='text-yellow-300'/> learnflex@gmail.com</p>
                <p className='mb-2 text-white'> <FaPhone className='text-yellow-300'/> 878454645</p>
            </div>
            <div className='flex'>
                <FaInstagram className='text-yellow-300 ms-10 mt-5'/>
                <FaFacebook className='text-yellow-300 ms-5 mt-5'/>
                <FaLinkedin className='text-yellow-300 ms-5 mt-5'/>
                <FaYoutube className='text-yellow-300 ms-5 mt-5'/>
            </div>
        </div>
        <div>
            <h2 className='text-xl text-yellow-300 font-bold mt-10'>Courses</h2>
            <ul className='mt-5'>
                <li className='mb-2 text-white'>Web Development</li>
                <li className='mb-2 text-white'>Full Stack Development</li>
                <li className='mb-2 text-white'>UI/UX Design</li>
                <li className='mb-2 text-white'>Python Programming</li>
                <li className='mb-2 text-white'>React JS</li>
                <li className='mb-2 text-white'>Digital Marketing</li>
            </ul>
        </div>
        <div>
            <h2 className='text-xl text-yellow-300 font-bold mt-10'>Quick Links</h2>
            <ul className='mt-5'>
                <li className='mb-2 text-white'>Home</li> 
                <li className='mb-2 text-white'>Courses</li>
                <li className='mb-2 text-white'>About</li> 
                <li className='mb-2 text-white'>Services</li> 
                <li className='mb-2 text-white'>Blog</li> 
                <li className='mb-2 text-white'>Contact</li>
            </ul> 
        </div>
        <div>
        <div className='flex justify-center text-center col-span-3 p-5 mt-10'></div>
            <p className='text-white'>© 2025 Learn Flex. All rights reserved.</p>
        </div>
    </div>
    </>
  )
}

export default Footer