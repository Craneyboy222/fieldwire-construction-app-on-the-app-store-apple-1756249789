import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button } from '@mui/material';

const schema = yup.object({
  customerName: yup.string().required('Customer name is required'),
  orderDate: yup.date().typeError('Invalid date').required('Order date is required'),
  totalAmount: yup.number().typeError('Total amount must be a number').positive('Total amount must be positive').required('Total amount is required'),
}).required();

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: { customerName: string; orderDate: Date; totalAmount: number }) => {
    // Implement order creation logic here
    console.log('Creating order', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <TextField
        {...register('customerName')}
        label="Customer Name"
        fullWidth
        error={!!errors.customerName}
        helperText={errors.customerName?.message}
        aria-invalid={!!errors.customerName}
      />
      <TextField
        {...register('orderDate')}
        label="Order Date"
        type="date"
        fullWidth
        InputLabelProps={{ shrink: true }}
        error={!!errors.orderDate}
        helperText={errors.orderDate?.message}
        aria-invalid={!!errors.orderDate}
      />
      <TextField
        {...register('totalAmount')}
        label="Total Amount"
        type="number"
        fullWidth
        error={!!errors.totalAmount}
        helperText={errors.totalAmount?.message}
        aria-invalid={!!errors.totalAmount}
      />
      <Button
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Order'}
      </Button>
    </form>
  );
};

export default OrderForm;
