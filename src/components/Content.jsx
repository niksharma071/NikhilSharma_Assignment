import React from 'react';
import arrow from '../assets/Shape.svg'; 

const Content = () => {
  return (
    <div className="flex flex-col items-start text-left max-w-162.5 pt-12 md:pt-24 font-['Inter']">
      
      <h1 className="text-[64px] font-medium leading-normal tracking-normal text-[#1A1A1A] mb-6">
        Deliver a high-<br />
        quality{' '}
        
        <span className="inline-block bg-[#FFECC3] rounded-full px-5 py-1">
          customer
        </span><br />
        
        <span className="inline-block bg-[#FFECC3] rounded-full px-5 py-1">
          experience
        </span>
        
        <img 
          src={arrow} 
          alt="Arrow" 
          className="inline-block ml-4 align-middle h-17.5 object-contain cursor-pointer hover:opacity-80 transition-opacity" 
        />
      </h1>

      <p className="text-[#5B5B5B] text-[18px] leading-[1.6] max-w-120">
        Embrace AI chatbot technology in a GPT-4-supported
        communication tool to help your customers, empower your
        team, and reduce your workload.
      </p>
      
    </div>
  );
};

export default Content;