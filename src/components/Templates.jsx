import React from 'react';

import chatPhotoMarketing from '../assets/chat-photo-marketing.svg';
import chatPhotoHR from '../assets/chat-photo-hr.svg';
import chatPhotoOther from '../assets/chat-photo-other.svg';
import buttonArrow from '../assets/iconoir_arrow-tr-white.svg';

const Templates = () => {
  const categories = [
    "E- Commerce", "Education", "Health Care", 
    "Financial", "HR", "Tourism"
  ];

  const templatesData = [
    {
      id: 1,
      title: "Chatbot for Marketing",
      description: "Provide recommendations and process transactions in a chat.",
      image: chatPhotoMarketing 
    },
    {
      id: 2,
      title: "Chatbot for HR",
      description: "Find talent and interact with candidates in an innovative way",
      image: chatPhotoHR
    },
    {
      id: 3,
      title: "Chatbot for Sales", // Guessed title for the third card
      description: "Optimise your sales funnel and give your team a boost.",
      image: chatPhotoOther
    }
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto py-20 lg:pl-[80px] px-[32px] lg:px-0 overflow-hidden font-['Inter'] flex flex-col lg:flex-row items-center lg:items-start gap-12 bg-[#F8F9FA]">
      
      <div className="w-full max-w-[515px] flex flex-col gap-[16px] shrink-0 pt-8">
        
        <h2 className="text-[48px] md:text-[56px] leading-[1.2] font-medium text-[#1A1A1A] tracking-tight mb-4">
          Use{' '}
          <span className="inline-block bg-[#C6FBE5] rounded-[24px] px-5 py-1">
            templates
          </span><br />
          to get started<br />
          your project
        </h2>

        <div className="flex flex-wrap gap-3 mt-4">
          {categories.map((category, index) => (
            <button 
              key={index}
              className="px-6 py-2 rounded-full border border-gray-400 text-[#1A1A1A] text-[15px] hover:bg-gray-100 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full flex flex-nowrap gap-6 overflow-x-auto no-scrollbar pb-8 lg:pr-[80px] snap-x">
        
        {templatesData.map((card) => (
          <div 
            key={card.id}
            className="w-[344px] h-[530px] shrink-0 bg-white rounded-[40px] p-6 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] snap-start"
          >
            <div className="w-full h-[220px] bg-gray-100 rounded-[24px] mb-6 flex items-center justify-center overflow-hidden">
               <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
               <span className="text-gray-400 italic text-sm"></span>
            </div>

            <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-2">
              {card.title}
            </h3>
            <p className="text-[#5B5B5B] text-[15px] leading-[1.6]">
              {card.description}
            </p>

            <button className="mt-auto w-full h-[56px] bg-[#111111] text-white rounded-[100px] flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <span className="font-medium text-[15px]">Try template for free</span>
              <img src={buttonArrow} alt="Arrow" className="w-[18px] h-[18px] object-contain" />
              
            </button>
            
          </div>
        ))}
        
      </div>
      
    </section>
  );
};

export default Templates;