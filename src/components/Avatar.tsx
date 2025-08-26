import React from 'react';
import classNames from 'classnames';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium', className }) => {
  const sizeClass = classNames({
    'w-8 h-8': size === 'small',
    'w-12 h-12': size === 'medium',
    'w-16 h-16': size === 'large'
  });

  return (
    <img
      className={classNames('rounded-full', sizeClass, className)}
      src={src}
      alt={alt}
      aria-label={`Avatar for ${alt}`}
    />
  );
};

export default Avatar;
