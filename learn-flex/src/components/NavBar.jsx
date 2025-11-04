import React from 'react'

const NavBar = () => {
    return (
        <>
            <div className='p-10 bg-blue-950'>
                <div className='container grid grid-cols-3 justify-between items-center'>
                    <div>
                        <h1 className='text-yellow-400 text-2xl font-bold'>Learn Flex</h1>
                        <p className='text-white '>smart Learning solutions</p>
                    </div>

                    <div className='flex justify-between items-center'>
                        <ul className='flex justify-between'>
                            <li className='text-white inline-block p-4'>Home</li>
                            <li className='text-white inline-block p-4'>courses</li>
                            <li className='text-white inline-block p-4'>about</li>
                            <li className='text-white inline-block p-4'>services</li>
                            <li className='text-white inline-block p-4'>blog</li>
                            <li className='text-white inline-block p-4'>contact</li>
                        </ul>
                    </div>
                    <div className='flex justify-end items-center gap-4'>
                        <div className='btn bg-yellow-300 p-2 w-20 text-center rounded-3xl'>Login</div>
                    </div>                
                </div>
            </div>
        </>
    )
}

export default NavBar