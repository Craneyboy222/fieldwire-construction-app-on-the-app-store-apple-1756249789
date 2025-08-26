import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value);
  };

  return (
    <div className="flex items-center">
      <label className="mr-2">Sort by:</label>
      <select onChange={handleSortChange} className="p-2 border rounded">
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;