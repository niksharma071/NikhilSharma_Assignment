import React from 'react';
import { Link } from 'react-router-dom';

const FooterColumn = ({ title, links }) => {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-white font-semibold text-[18px] mb-2">{title}</h4>
      <ul className="flex flex-col gap-3">
        {links.map((link, index) => {
          return (
            <li key={index}>
              <Link to={link} className="text-gray-400 hover:text-white transition-colors text-[15px]">
                {link}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FooterColumn;