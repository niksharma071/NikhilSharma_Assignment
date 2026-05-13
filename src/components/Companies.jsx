import React from 'react';

const Companies = () => {
  const companies = [1, 2, 3, 4, 5, 6];

  return (
    <section className="w-full max-w-[1376px] mx-auto py-8 md:py-12 bg-white px-6 md:px-16 overflow-hidden">
        
      

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8 place-items-center">
        {companies.map((id) => (
          <div
            key={id}
            className="w-full max-w-[180px] h-[60px] md:h-[80px] flex items-center justify-center text-lg md:text-xl lg:text-2xl font-bold text-gray-400 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
          >
            Company {id}
          </div>
        ))}
      </div>
      
    </section>
  );
};

export default Companies;