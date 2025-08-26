import React from 'react';
import { useState } from 'react';
import classNames from 'classnames';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={classNames('relative', className)}>
      {!isLoaded && <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true"></div>}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={classNames('transition-opacity duration-500', { 'opacity-0': !isLoaded })}
      />
    </div>
  );
};

export default Image;
