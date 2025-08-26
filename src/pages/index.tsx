import React from 'react';
import Link from 'next/link';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-6xl font-bold">Welcome to Project Management App</h1>
      <p className="mt-3 text-2xl">
        <Link href="/dashboard">
          <a className="underline text-blue-600 hover:text-blue-800">Go to Dashboard</a>
        </Link>
      </p>
    </div>
  );
};

export default HomePage;