import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="flex space-x-4">
      <NavLink to="/" className="text-blue-500 hover:text-blue-700">Home</NavLink>
      <NavLink to="/projects" className="text-blue-500 hover:text-blue-700">Projects</NavLink>
      <NavLink to="/settings" className="text-blue-500 hover:text-blue-700">Settings</NavLink>
    </nav>
  );
};

export default Navigation;
