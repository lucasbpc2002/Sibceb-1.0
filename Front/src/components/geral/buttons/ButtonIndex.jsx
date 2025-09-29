import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ButtonIndex = ({ title, description, path }) => {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white text-blue-900 border border-white rounded-full w-60 py-4 px-4 transition duration-300 hover:bg-blue-900 hover:text-white hover:border-white cursor-pointer"
      onClick={() => navigate(path)}
    >
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-sm mt-1">{description}</p>
    </div>
  );
};
