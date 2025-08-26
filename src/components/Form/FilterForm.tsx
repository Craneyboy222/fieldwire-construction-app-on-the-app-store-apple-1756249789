import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button, MenuItem } from '@mui/material';

const statuses = ['Pending', 'In Progress', 'Completed'];

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { status: string }) => {
    // Implement filter logic here
    console.log('Filtering by status', data.status);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <TextField
        {...register('status')}
        label="Status"
        select
        fullWidth
        aria-label="status"
      >
        {statuses.map((status) => (
          <MenuItem key={status} value={status}>
            {status}
          </MenuItem>
        ))}
      </TextField>
      <Button
        type="submit"
        variant="contained"
        color="primary"
      >
        Filter
      </Button>
    </form>
  );
};

export default FilterForm;
