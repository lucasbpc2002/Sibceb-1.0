import React from 'react';
import { useNavigate } from 'react-router-dom';

export const PortalCard = ({ icon: Icon, title, color, listItems, path, buttonColor }) => {
  const navigate = useNavigate();

  return (
    <div className={`${color} rounded-3xl p-8 w-80 flex flex-col items-center shadow-lg`}>
      <div className="text-white mb-4">
        <Icon size={60} />
      </div>
      <h2 className="text-lg font-semibold text-white mb-4">{title}</h2>
      <ul className="text-white text-center text-base space-y-2 w-full border-t border-white pt-4">
        {listItems.map((item, index) => (
          <li
            key={index}
            className={`${index !== 0 ? 'border-t border-white pt-2' : ''}`}
          >
            {item}
          </li>
        ))}
      </ul>
      <button
        className={`mt-6 bg-white ${buttonColor} py-2 px-6 rounded-full text-sm font-bold hover:bg-gray-100 transition`}
        onClick={() => navigate(path)}
      >
        ACESSAR
      </button>
    </div>
  );
};
