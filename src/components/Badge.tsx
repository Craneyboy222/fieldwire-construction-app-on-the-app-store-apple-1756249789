import React from 'react';
import classNames from 'classnames';

interface BadgeProps {
  text: string;
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'primary', className }) => {
  return (
    <span
      className={classNames(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        {
          'bg-blue-100 text-blue-800': color === 'primary',
          'bg-gray-100 text-gray-800': color === 'secondary',
          'bg-green-100 text-green-800': color === 'success',
          'bg-red-100 text-red-800': color === 'danger',
          'bg-yellow-100 text-yellow-800': color === 'warning'
        },
        className
      )}
      aria-label={`Badge: ${text}`}
    >
      {text}
    </span>
  );
};

export default Badge;
