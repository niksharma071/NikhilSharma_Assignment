import React from 'react'
import FooterColumn from './FooterColumn'
import SocialButton from './SocialButton'
import icon from '../assets/Vector.svg'

function Footer() {
  return (
    <footer className="w-full max-w-[1440px] mx-auto px-[32px] pb-8 font-['Inter'] mt-12">
      <div className="bg-[#111111] rounded-[40px] px-6 lg:px-[48px] pt-[80px] pb-[56px] flex flex-col gap-[80px] min-h-[537px]">

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8">
          
          <FooterColumn title="Company" links={['About Rotar AI', 'Pricing', 'Demo']} />
          <FooterColumn title="Resources" links={['Blog', 'Events', 'Tool Library']} />
          <FooterColumn title="Legal" links={['Terms of Use', 'Privacy Policy']} />

          <div className="col-span-2 lg:pl-10">
            <p className="text-gray-400 text-[15px] leading-[1.6] max-w-[400px]">
              We are at the forefront of AI chatbot development, revolutionizing the way businesses engage with their customers.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="w-full h-[1px] bg-gray-800"></div>

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            
            <div className="flex flex-wrap items-center justify-center gap-4">
              <SocialButton url="https://instagram.com">Instagram</SocialButton>
              <SocialButton url="https://linkedin.com">LinkedIn</SocialButton>
              <SocialButton url="https://twitter.com">Twitter</SocialButton>
              <SocialButton url="https://github.com">Github</SocialButton>
            </div>

            <div className="flex-1 max-w-[600px] w-full flex items-center justify-center gap-3 px-6 py-3 rounded-full border border-gray-600 text-gray-300 text-[14px]">
              <img src={icon} alt="Icon" className="w-[20px] h-[20px] object-contain" />
              <span>Rotar AI. All Rights Reserved</span>
            </div>
            
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer