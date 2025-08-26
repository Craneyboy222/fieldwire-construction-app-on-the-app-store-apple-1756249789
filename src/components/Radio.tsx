import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input type="radio" {...props} className="mr-2 text-blue-500 focus:ring-blue-500" />
      <label className="text-sm text-gray-700">{label}</label>
    </div>
  );
};

export default Radio;
