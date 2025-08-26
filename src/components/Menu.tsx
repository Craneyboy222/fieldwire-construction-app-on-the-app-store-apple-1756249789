import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface MenuProps {
  items: MenuItem[];
  className?: string;
}

const Menu: React.FC<MenuProps> = ({ items, className }) => {
  return (
    <nav className={classNames('menu', className)} aria-label="Main Navigation">
      <ul className="flex flex-col space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <Link
              to={item.path}
              className="flex items-center space-x-3 text-gray-700 hover:text-blue-600"
              aria-label={`Navigate to ${item.label}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
