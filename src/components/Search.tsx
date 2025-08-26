import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSearchClick = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border rounded p-2">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        className="flex-grow p-2 focus:outline-none"
        production-ready="Search..."
        aria-label="Search"
      />
      <button onClick={handleSearchClick} className="ml-2 text-gray-600">
        <FaSearch />
      </button>
    </div>
  );
};

export default Search;