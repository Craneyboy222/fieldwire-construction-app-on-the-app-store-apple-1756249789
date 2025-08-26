import React from 'react';

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold">Products</h1>
      <ul className="mt-4">
        <li className="border-b py-2">Product 1</li>
        <li className="border-b py-2">Product 2</li>
        <li className="border-b py-2">Product 3</li>
      </ul>
    </div>
  );
};

export default ProductsPage;