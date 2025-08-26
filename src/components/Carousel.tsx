import React, { useState } from 'react';

interface CarouselProps {
  items: React.ReactNode[];
}

const Carousel: React.FC<CarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  return (
    <div className="relative">
      <div className="overflow-hidden">
        {items.map((item, index) => (
          <div
            key={index}
            className={`transition-transform duration-500 ${
              index === currentIndex ? 'block' : 'hidden'
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <button onClick={goToPrevious} className="absolute left-0 top-1/2 transform -translate-y-1/2">
        Prev
      </button>
      <button onClick={goToNext} className="absolute right-0 top-1/2 transform -translate-y-1/2">
        Next
      </button>
    </div>
  );
};

export default Carousel;