import React from 'react'
import { FaArrowAltCircleUp } from "react-icons/fa";

const Landing = () => {
    return (
        <div className='container'>
            <div className='container-flex mt-20'>
                <div className=''>
                    <h2 className='text-xl flex justify-center items-center font-bold'>Featured Courses</h2>

                </div>            
            </div>

            <div className='md:grid grid-cols gap-4 flex flex-wrap mt-10'>
                <div></div>
                <div className='flex justify-center items-center gap-4'>
                    <div className='card bg-white rounded-2xl border-white shadow mt-5 ms-5 p-2 w-100'>
                        <div >
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/1200px-HTML5_logo_and_wordmark.svg.png" alt=""
                                className='w-50 h-40' />
                        </div>
                        <div >
                            <h2 className='mt-5 text-m font-bold'>Web Development</h2>
                            <p>Build responsive and interactive
                                websites using HTML, CSS, and
                                JavaScript. Great for beginners who
                                want to enter the tech world.</p>
                            <div>
                                <button className='bg-yellow-500 text-white p-2 mt-5 w-full rounded-3xl'>
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className='card bg-white rounded-2xl border-white shadow mt-5 ms-5 w-100 p-2'>
                        <div >
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf1XMpyLCIOCShy8C5k499rEaLJtX257Ltzw&s" alt=""
                                className='w-50 h-40' />
                        </div>
                        <div >
                            <h2 className='mt-5 text-m font-bold'>Full Stack Development </h2>
                            <p>Learn both front-end (React, HTML, CSS)
                                and back-end (Node.js, Express,
                                MongoDB) to create complete web
                                applications.</p>
                            <div>
                                <button className='bg-yellow-500 text-white p-2 mt-5 w-full rounded-3xl'>
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className='card bg-white rounded-2xl border-white shadow mt-5 ms-5 p-2 w-100'>
                        <div >
                            <img src="https://img.freepik.com/premium-vector/white-background-with-black-blue-logo-that-says-u_697205-872.jpg?semt=ais_hybrid&w=740&q=80" alt=""
                                className='w-50 h-40' />
                        </div>
                        <div >
                            <h2 className='mt-5 text-m font-bold'>UI/UX Design </h2>
                            <p>Design intuitive user interfaces and
                                experiences. Covers wireframing,
                                prototyping, user research, and tools
                                like Figma.</p>
                            <div>
                                <button className='bg-yellow-500 text-white p-2 mt-5 w-full rounded-3xl'>
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className='flex justify-center items-center gap-4'>
                    <div className='card bg-white rounded-2xl border-white shadow ms-5 p-2 w-100'>
                        <div >
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6ZMz1hjBcRWGS-Jg8kcHK2eJI_p4aRp_NZw&s" alt=""
                                className='w-50 h-40' />
                        </div>
                        <div >
                            <h2 className='mt-5 text-m font-bold'>Python programming </h2>
                            <p>Learn Python from scratch — great for
                                beginners, automation tasks, data
                                handling, and backend development.</p>
                            <div>
                                <button className='bg-yellow-500 text-white p-2 mt-5 w-full rounded-3xl'>
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className='card bg-white rounded-2xl border-white shadow ms-5 p-2 w-100'>
                        <div >
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s" alt=""
                                className='w-50 h-40' />
                        </div>
                        <div >
                            <h2 className='mt-5 text-m font-bold'>React JS </h2>
                            <p>Master component-based web
                                development using React. Ideal for
                                building fast, modern user interfaces.</p>
                            <div>
                                <button className='bg-yellow-500 text-white p-2 mt-5 w-full rounded-3xl'>
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className='card bg-white rounded-2xl border-white shadow ms-5 p-2 w-100'>
                        <div >
                            <img src="https://img.freepik.com/premium-vector/digital-marketing-service-logo-design_1228438-357.jpg?semt=ais_hybrid&w=740&q=80" alt=""
                                className='w-50 h-40' />
                        </div>
                        <div >
                            <h2 className='mt-5 text-m font-bold'>Digital Marketing </h2>
                            <p>Understand SEO, content creation,
                                analytics, and ad strategies to promote
                                brands and grow audiences online.</p>
                            <div>
                                <button className='bg-yellow-500 text-white p-2 mt-5 w-full rounded-3xl'>
                                    Read More
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex justify-center items-center'>
                <button className='btn bg-blue-950 text-white p-3 mt-10 rounded-3xl w-40 ms-10'>
                    Explore More
                </button>
            </div>


            <div className='container-flex items-center mt-20 mb-10 p-10'>
                <h2 className='text-xl font-bold flex justify-start ps-30'>Have Questions</h2>
                <div className='container-flex ps-25 m-5'>
                    <form action="">
                        <div>
                            <input className='border border-yellow-400 rounded p-2 me-2 w-1/3' type="text" placeholder='First Name' />
                            <input className='border border-yellow-400 rounded p-2 w-1/3' type="text" placeholder='last Name' />

                        </div>
                        <div className='mt-2'>
                            <input className='border border-yellow-400 rounded p-2 me-2  w-1/3' type="text" placeholder='Phone Number' />
                            <input className='border border-yellow-400 rounded p-2 w-1/3' type="text" placeholder='Course' />
                        </div>
                        <div className='mt-2'>
                            <input className='border border-yellow-400 rounded p-2 w-219' type="text" placeholder='Email' />
                        </div>
                        <div className='mt-2'>
                            <textarea className='border border-yellow-400 rounded p-2 w-219' type="text" placeholder='description' />
                        </div>
                    </form>
                    <div className='flex justify-center items-center'>
                        <button className='btn bg-blue-950 text-white p-3 mt-10 rounded-3xl w-40 ms-10'>
                            Send Enquiry
                        </button>
                    </div>
                </div>
            </div>

            {/* back to top button */}
            <div>
                <button className='bg-blue-950 text-white p-3 mt-10 rounded-3xl ms-10 mb-10'>
                    <FaArrowAltCircleUp className='' />
                </button>
            </div>
        </div>
    )
}

export default Landing