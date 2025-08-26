import React from 'react';
import { GetServerSideProps } from 'next';
import { useQuery } from 'react-query';
import { fetchCategoryDetail } from '../../api/categories';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorComponent from '../../components/ErrorComponent';
import { Category } from '../../types';

interface CategoryDetailProps {
  id: string;
}

const CategoryDetail: React.FC<CategoryDetailProps> = ({ id }) => {
  const { data, error, isLoading } = useQuery<Category, Error>(['category', id], () => fetchCategoryDetail(id));

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error.message} />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Category Details</h1>
      <div className="bg-white shadow-md rounded p-6">
        <h2 className="text-xl font-semibold">{data?.name}</h2>
        <p>Description: {data?.description}</p>
        {/* Add more details as needed */}
      </div>
    </div>
  );
};

export default CategoryDetail;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  return {
    props: {
      id,
    },
  };
};