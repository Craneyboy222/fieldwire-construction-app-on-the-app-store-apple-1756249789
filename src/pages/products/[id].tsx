import React from 'react';
import { useRouter } from 'next/router';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold">Product Detail</h1>
      <p className="mt-4">Details for product ID: {id}</p>
    </div>
  );
};

export default ProductDetailPage;