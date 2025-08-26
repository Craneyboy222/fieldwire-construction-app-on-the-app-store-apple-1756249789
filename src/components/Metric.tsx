import React from 'react';

interface MetricProps {
  value: number;
  description: string;
}

const Metric: React.FC<MetricProps> = ({ value, description }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md">
      <span className="text-3xl font-bold text-blue-600">{value}</span>
      <span className="text-sm font-medium text-gray-500">{description}</span>
    </div>
  );
};

export default Metric;