import React from 'react';
import AdminLayout from '../components/AdminLayout';

const AdminDashboard: React.FC = () => {
  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p>Welcome to the admin dashboard. Here you can manage users, products, and orders.</p>
        {/* Add more admin overview components */}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;