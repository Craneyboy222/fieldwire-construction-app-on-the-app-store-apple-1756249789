import React from 'react';
import { useQuery } from 'react-query';
import { fetchOrders } from '../../api/admin';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorComponent from '../../components/ErrorComponent';
import AdminLayout from '../../components/AdminLayout';

const AdminOrders: React.FC = () => {
  const { data: orders, error, isLoading } = useQuery('adminOrders', fetchOrders);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error.message} />;

  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Order Management</h1>
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2">Order ID</th>
              <th className="py-2">Customer</th>
              <th className="py-2">Total Amount</th>
              <th className="py-2">Status</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((order) => (
              <tr key={order.id} className="bg-gray-100">
                <td className="py-2 px-4">{order.id}</td>
                <td className="py-2 px-4">{order.customerName}</td>
                <td className="py-2 px-4">${order.totalAmount}</td>
                <td className="py-2 px-4">{order.status}</td>
                <td className="py-2 px-4">
                  {/* Add actions such as view/edit */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;