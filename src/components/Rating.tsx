import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  totalStars?: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {[...Array(totalStars)].map((_, index) => (
        <FaStar
          key={index}
          className={`cursor-pointer ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          onClick={() => handleRating(index + 1)}
          aria-label={`Rate ${index + 1} star`}
        />
      ))}
    </div>
  );
};

export default Rating;