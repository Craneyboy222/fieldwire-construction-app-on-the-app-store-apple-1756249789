import React from 'react';

const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold">User Profile</h1>
      <div className="mt-4">
        <h2 className="text-xl">Profile Details</h2>
        <p>Name: John Doe</p>
        <p>Email: johndoe@example.com</p>
        <button className="mt-2 bg-blue-500 text-white py-2 px-4 rounded">Edit Profile</button>
      </div>
    </div>
  );
};

export default ProfilePage;