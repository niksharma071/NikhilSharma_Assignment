import React, { useState } from 'react';
import arrowimg from '../assets/iconoir_arrow-tr.svg';
import circles from '../assets/ShapeCircle.svg'

export default function Hero() {
    const [formInputs, setFormInputs] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
    });

    const handleInputChange = (e) => {
        setFormInputs({ ...formInputs, [e.target.name]: e.target.value });
    };

    const submitForm = (e) => {
        e.preventDefault(); 
        console.log("User submitted:", formInputs); 
    };

    return (
        <section className="w-[1376px] max-w-full min-h-[795px] h-auto rounded-[40px] opacity-100 bg-white mx-auto px-6 lg:px-16 py-12 lg:py-0 font-sans flex flex-col justify-center box-border shadow-sm border border-gray-100">
            <div className="flex flex-col lg:flex-row gap-12 items-center w-full">
                
                <div className="flex-1 w-full">
                    <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-medium leading-[1.3] text-gray-900 m-0 font-['Inter']">
                        Website Development<br className="hidden sm:block" />
                        & Designing <span className="bg-[#BCFCDC] rounded-xl px-2 py-1 box-decoration-clone inline-block mt-2 lg:mt-0">for<br className="hidden sm:block" />Business Growth</span>
                        
                        <span className="inline-block align-middle ml-2 sm:ml-4 -mt-2">
                            <img src={circles} alt="" className="h-8 sm:h-auto" />
                        </span>
                    </h1>
                    
                    <p className="text-base sm:text-lg text-gray-800 mt-6 sm:mt-8 max-w-[520px] leading-relaxed">
                        Embrace AI chatbot technology in a GPT-4-supported communication
                        tool to help your customers, empower your team, and reduce your workload.
                    </p>

                    <div className="bg-[#FFECC3] rounded-[40px] p-6 sm:p-8 mt-8 sm:mt-10 max-w-[600px] h-auto sm:h-64 flex flex-col justify-end">
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                            Guide: The Rotar AI<br />Tutorial Hand Book
                        </h3>
                        <p className="text-sm text-gray-700 m-0 leading-relaxed">
                            Everything you need to know about the first steps in chatbots.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-4 flex-1 w-full mt-8 lg:mt-0">
                    
                    <div className="bg-[#FFDFA3] rounded-[40px] p-4">
                        <form className="bg-white rounded-[30px] p-6 sm:p-8 min-h-[500px] flex flex-col justify-between" onSubmit={submitForm}>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                                    You can start with just one click.
                                </h3>
                                
                                <div className="mb-4">
                                    <label className="block text-sm text-gray-500 mb-1.5">Name</label>
                                    <input 
                                        name="name" 
                                        type="text" 
                                        placeholder="Name" 
                                        value={formInputs.name} 
                                        onChange={handleInputChange} 
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#00E676]"
                                    />
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                                    <div className="flex-1">
                                        <label className="block text-sm text-gray-500 mb-1.5">Email</label>
                                        <input 
                                            name="email" 
                                            type="email" 
                                            placeholder="Email" 
                                            value={formInputs.email} 
                                            onChange={handleInputChange} 
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#00E676]"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm text-gray-500 mb-1.5">Phone No</label>
                                        <input 
                                            name="phone" 
                                            type="tel" 
                                            placeholder="Phone No" 
                                            value={formInputs.phone} 
                                            onChange={handleInputChange} 
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#00E676]"
                                        />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm text-gray-500 mb-1.5">Service</label>
                                    <select 
                                        name="service" 
                                        value={formInputs.service} 
                                        onChange={handleInputChange}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#00E676] bg-white cursor-pointer"
                                    >
                                        <option value="" disabled>Select a service</option>
                                        <option value="web-dev">Web Development</option>
                                        <option value="design">Designing</option>
                                        <option value="chatbot">AI Chatbot</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end mt-6">
                                <button type="submit" className="bg-[#00E676] text-black border-none rounded-full px-7 py-3.5 font-bold cursor-pointer flex items-center gap-2 hover:bg-[#00c968] transition-colors w-full sm:w-auto justify-center">
                                    Submit <span><img src={arrowimg} alt="" /></span>
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="bg-[#BCFCDC] rounded-[40px] p-6 flex-1 flex flex-col justify-between h-auto sm:h-[178px]">
                            <h2 className="text-3xl sm:text-[42px] font-bold text-gray-900 m-0 mb-4 sm:mb-0">+ 500</h2>
                            <p className="text-sm text-gray-800 m-0 leading-relaxed">
                                Big companies use Rotar AI for their services
                            </p>
                        </div>
                        
                        <div className="bg-black text-white rounded-[40px] p-6 flex-1 flex flex-col justify-between h-auto sm:h-[178px] relative overflow-hidden">
                            <p className="text-lg m-0 relative z-10 mb-4 sm:mb-0">✦ ✦ ✦</p>
                            <h3 className="text-xl sm:text-[22px] font-bold m-0 leading-[1.3] relative z-10">
                                AI-driven<br />customer service
                            </h3>
                        </div>
                    </div>
                </div>
                
            </div>
        </section>
    );
}