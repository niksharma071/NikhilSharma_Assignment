import React from 'react';
import integrationsImage from '../assets/Card.svg'; 

const AboutCard = () => {
  return (
    <div className="mt-12 w-full flex justify-start">
      
      <img 
        src={integrationsImage} 
        alt="Automate your workflow with our integrations" 
        className="w-full max-w-[612.44px] md:h-[436px] object-cover rounded-[40px] shadow-sm"
      />
      
    </div>
  );
}

export default AboutCard;