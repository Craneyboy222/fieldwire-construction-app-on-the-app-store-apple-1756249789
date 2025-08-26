import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input type="checkbox" {...props} className="mr-2 text-blue-500 focus:ring-blue-500" />
      <label className="text-sm text-gray-700">{label}</label>
    </div>
  );
};

export default Checkbox;
