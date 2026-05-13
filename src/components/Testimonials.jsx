import React from 'react';
import ClientImage from "../assets/client-image.svg";
import QuoteIcon from "../assets/group14.svg";
import PaginationBadge from "../assets/frame53.svg";
import ArrowIcon from "../assets/iconoir_arrow-tr-white.svg";

function Testimonials() {
  return (
    <section className="bg-white w-full max-w-[1440px] mx-auto px-6 lg:px-[64px] py-16 lg:py-[80px] font-['Inter'] min-h-[867px] flex flex-col justify-center">

      <div className="flex flex-col md:flex-row gap-6 mb-12">

        <div className="flex-1">
          <h2 className="text-[#111111] font-medium text-[40px] md:text-[56px] leading-[1.2] md:leading-[1.5] tracking-tight">
            What top-tier companies tell about our product
          </h2>
        </div>

        <div className="w-full md:w-[320px] shrink-0 bg-[#F5F5F5] rounded-[24px] flex items-center p-8">
          <p className="text-gray-500 text-[16px] leading-[1.5]">
            Join the growing number of businesses and companies that have experienced the transformative impact of our chatbot services.
          </p>
        </div>

      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1">

        <div className="relative w-full lg:w-[440px] h-[350px] lg:h-[440px] rounded-[32px] overflow-hidden shrink-0">
          <img src={ClientImage} alt="Mbida Messi" className="w-full h-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="flex flex-col flex-1 gap-6">

          <div>
            <span className="inline-flex items-center gap-2 bg-[#111111] text-white rounded-full px-5 py-2.5 text-[14px] font-medium">
              <img src={QuoteIcon} alt="" className="w-4 h-4 object-contain" />
              Client Testimonial
            </span>
          </div>

          <div className="rounded-[32px] flex-1 p-8 md:p-12 bg-[#00FF7F] flex items-center">
            <p className="text-[#111111] text-[20px] md:text-[28px] leading-[1.5] font-normal">
              I was amazed by the level of assistance I received from the AI Chatbot provided by ROTAR AI. It quickly understood my questions and provided accurate and helpful responses.
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto pt-2">
            
            <img src={PaginationBadge} alt="Pagination" className="h-[40px] object-contain" />
            
            <button className="flex items-center gap-2 bg-[#111111] text-white rounded-full px-8 py-4 text-[16px] font-medium hover:bg-gray-800 transition-colors">
              See more testimoni
              <img src={ArrowIcon} alt="" className="w-5 h-5 object-contain" />
            </button>
            
          </div>

        </div>

      </div>

    </section>
  );
}

export default Testimonials;