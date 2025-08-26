import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button, MenuItem } from '@mui/material';

const schema = yup.object({
  productName: yup.string().required('Product name is required'),
  description: yup.string().required('Description is required'),
  price: yup.number().typeError('Price must be a number').positive('Price must be positive').required('Price is required'),
  category: yup.string().required('Category is required')
}).required();

const categories = ['Electronics', 'Books', 'Clothing', 'Home'];

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: { productName: string; description: string; price: number; category: string }) => {
    // Implement product creation logic here
    console.log('Creating product', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <TextField
        {...register('productName')}
        label="Product Name"
        fullWidth
        error={!!errors.productName}
        helperText={errors.productName?.message}
        aria-invalid={!!errors.productName}
      />
      <TextField
        {...register('description')}
        label="Description"
        fullWidth
        error={!!errors.description}
        helperText={errors.description?.message}
        aria-invalid={!!errors.description}
      />
      <TextField
        {...register('price')}
        label="Price"
        type="number"
        fullWidth
        error={!!errors.price}
        helperText={errors.price?.message}
        aria-invalid={!!errors.price}
      />
      <TextField
        {...register('category')}
        label="Category"
        select
        fullWidth
        error={!!errors.category}
        helperText={errors.category?.message}
        aria-invalid={!!errors.category}
      >
        {categories.map((category) => (
          <MenuItem key={category} value={category}>
            {category}
          </MenuItem>
        ))}
      </TextField>
      <Button
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Saving...' : 'Save Product'}
      </Button>
    </form>
  );
};

export default ProductForm;
