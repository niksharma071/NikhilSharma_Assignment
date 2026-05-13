import React from 'react';
import groupCardSvg from '../assets/group-card.svg'; 

const AboutGroupCard = () => {
  return (
    <div className="w-full max-w-[651.53px] flex justify-center md:justify-end">
      
      <img 
        src={groupCardSvg} 
        alt="Features including Live Chat, AI Chatbots, Communication Centralization, and Audience Insights" 
        className="w-full h-auto object-contain"
      />
      
    </div>
  );
};

export default AboutGroupCard;