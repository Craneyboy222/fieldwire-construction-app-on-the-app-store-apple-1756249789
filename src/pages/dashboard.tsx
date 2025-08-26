import React from 'react';
import { useQuery } from 'react-query';
import { fetchProjects } from '../api';

const DashboardPage: React.FC = () => {
  const { data, error, isLoading } = useQuery('projects', fetchProjects);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error occurred: {error.message}</div>;

  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <ul>
        {data.map(project => (
          <li key={project.id} className="border-b py-2">
            {project.name} - {project.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DashboardPage;