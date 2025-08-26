import React from 'react';

interface StatsProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}

const Stats: React.FC<StatsProps> = ({ label, value, icon }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <div className="flex items-center">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
          {icon}
        </div>
        <div className="ml-4">
          <dt className="text-sm font-medium text-gray-500 truncate">
            {label}
          </dt>
          <dd className="mt-1 text-xl font-semibold text-gray-900">
            {value}
          </dd>
        </div>
      </div>
    </div>
  );
};

export default Stats;