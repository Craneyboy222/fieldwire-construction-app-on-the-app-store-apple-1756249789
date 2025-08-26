import React from 'react';
import AdminLayout from '../../components/AdminLayout';

const AdminProducts: React.FC = () => {
  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Product Management</h1>
        <p>Manage your products here.</p>
        {/* Add product management components */}
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;