import React from 'react';

type ProgressProps = {
  value: number;
  max: number;
};

const Progress: React.FC<ProgressProps> = ({ value, max }) => {
  const percentage = (value / max) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-md">
      <div
        className="bg-blue-500 h-2 rounded-md"
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label="Progress"
      />
    </div>
  );
};

export default Progress;
