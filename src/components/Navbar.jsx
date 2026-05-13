import React from "react";
import { Link } from "react-router-dom";
import arrowimg from '../assets/iconoir_arrow-tr.svg';

export default function Navbar() {
  const navItems = [
    { name: "Product", path: "/product" },
    { name: "Solutions", path: "/solutions" },
    { name: "Resources", path: "/resources" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <nav className="w-full max-w-[1280px] min-h-[80px] md:h-[108px] bg-gray-100 rounded-[20px] mx-auto flex items-center justify-between px-6 md:px-10 mt-6 gap-4">
      
      <div className="flex-shrink-0">
         <Link to="/" className="font-bold text-xl tracking-wide">
         </Link>
      </div>

      <div className="hidden md:flex items-center gap-6 lg:gap-10">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="text-gray-800 text-[14px] lg:text-[16px] font-medium hover:text-[#00E676] transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className="flex-shrink-0 flex justify-end">
        <Link
          to="/demo"
          className="flex items-center gap-2 bg-[#00FF7F] hover:bg-[#00D66A] text-black font-semibold text-[14px] lg:text-[16px] px-5 py-2.5 lg:px-6 lg:py-3 rounded-full transition-all duration-300 transform hover:scale-105"
        >
          Book a demo
          <img src={arrowimg} alt="" className="w-4 h-4 lg:w-auto lg:h-auto" />
        </Link>
      </div>

    </nav>
  );
}