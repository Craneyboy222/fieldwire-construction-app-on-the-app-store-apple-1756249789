import React from 'react';

const OrdersPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold">Orders</h1>
      <ul className="mt-4">
        <li className="border-b py-2">Order 1</li>
        <li className="border-b py-2">Order 2</li>
        <li className="border-b py-2">Order 3</li>
      </ul>
    </div>
  );
};

export default OrdersPage;