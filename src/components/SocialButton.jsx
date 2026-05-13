import React from 'react'

const SocialButton = ({ children, url }) => (
  <a 
    href={url} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="px-6 py-2 rounded-full border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 transition-colors text-[14px]"
  >
    {children}
  </a>
);

export default SocialButton;