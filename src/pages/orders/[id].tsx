import React from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { fetchOrderDetails } from '../../api/orders';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorComponent from '../../components/ErrorComponent';
import { Order } from '../../types';
import { useQuery } from 'react-query';

interface OrderDetailProps {
  id: string;
}

const OrderDetail: React.FC<OrderDetailProps> = ({ id }) => {
  const { data, error, isLoading } = useQuery<Order, Error>(['order', id], () => fetchOrderDetails(id));

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error.message} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      <div className="bg-white shadow-md rounded p-6">
        <h2 className="text-xl font-semibold">Order ID: {data?.id}</h2>
        <p>Status: {data?.status}</p>
        <p>Customer: {data?.customerName}</p>
        <p>Total Amount: ${data?.totalAmount}</p>
        {/* Add more details as needed */}
      </div>
    </div>
  );
};

export default OrderDetail;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  return {
    props: {
      id,
    },
  };
};