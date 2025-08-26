import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const sampleData = [
  { name: 'Jan', sales: 4000, users: 2400, amt: 2400 },
  { name: 'Feb', sales: 3000, users: 1398, amt: 2210 },
  { name: 'Mar', sales: 2000, users: 9800, amt: 2290 },
  { name: 'Apr', sales: 2780, users: 3908, amt: 2000 },
  { name: 'May', sales: 1890, users: 4800, amt: 2181 },
  { name: 'Jun', sales: 2390, users: 3800, amt: 2500 },
  { name: 'Jul', sales: 3490, users: 4300, amt: 2100 },
];

const AdminAnalytics: React.FC = () => {
  return (
    <AdminLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={sampleData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#8884d8" />
            <Line type="monotone" dataKey="users" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;