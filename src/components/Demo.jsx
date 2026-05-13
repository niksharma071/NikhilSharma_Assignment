import React from 'react';
import bgImage from "../assets/bg-green.svg";
import bookaDemoIcon from "../assets/iconoir_arrow-tr-white.svg";
import contactUsIcon from "../assets/contact-us-icon.svg";

function Demo() {
    return (
        <section className="w-full max-w-[1376px] mx-auto relative flex flex-col justify-center my-12 rounded-[40px] overflow-hidden">

            <img 
                src={bgImage} 
                alt="Green Background" 
                className="w-full h-full object-cover absolute top-0 left-0 z-0" 
            />

            <div className="relative z-10 px-6 md:px-[80px] py-12 md:py-[80px] flex flex-col gap-8 md:gap-10">

                <h2 className="text-[#111111] font-medium text-4xl md:text-[56px] leading-[1.2] md:leading-[1.1] max-w-[850px] font-['Inter'] tracking-tight m-0">
                    Take control of your productivity<br className="hidden md:block" /> with a GPT-4 chatbot now
                </h2>
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-4">

                    <p className="text-[#111111] text-[16px] md:text-[18px] leading-[1.6] max-w-[400px] m-0 font-['General_Sans',_sans-serif]">
                        Transform your Customer Service with Rotar's AI and GPT-4 Powered Chatbot Solution. Try it free now.
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 w-full md:w-auto">

                        <button className="flex items-center justify-center gap-2 bg-[#111111] text-white rounded-full px-8 py-4 text-[16px] font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto">
                            Book a Demo
                            <img src={bookaDemoIcon} alt="" className="w-5 h-5 object-contain" />
                        </button>

                        <button className="flex items-center justify-center gap-2 bg-transparent text-[#111111] border border-[#111111] rounded-full px-8 py-4 text-[16px] font-medium hover:bg-[#111111] hover:text-white transition-all group w-full sm:w-auto">
                            Contact Us
                            <img src={contactUsIcon} alt="" className="w-5 h-5 object-contain transition-all group-hover:brightness-0 group-hover:invert" />
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Demo;