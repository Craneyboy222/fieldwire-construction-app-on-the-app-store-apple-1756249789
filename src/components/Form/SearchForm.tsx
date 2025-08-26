import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button } from '@mui/material';

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { searchTerm: string }) => {
    // Implement search logic here
    console.log('Searching for', data.searchTerm);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <TextField
        {...register('searchTerm')}
        label="Search"
        fullWidth
        aria-label="search"
      />
      <Button
        type="submit"
        variant="contained"
        color="primary"
      >
        Search
      </Button>
    </form>
  );
};

export default SearchForm;
