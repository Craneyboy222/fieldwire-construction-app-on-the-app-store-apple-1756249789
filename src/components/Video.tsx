import React from 'react';
import { useState } from 'react';

interface VideoProps {
  src: string;
  className?: string;
  controls?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, className, controls = true }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative">
      {!isLoaded && <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true"></div>}
      <video
        src={src}
        className={className}
        controls={controls}
        onCanPlay={() => setIsLoaded(true)}
        aria-label="Video player"
      />
    </div>
  );
};

export default Video;
