import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, type, onClose }) => {
  const typeClasses = {
    success: 'bg-green-100 text-green-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    warning: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <div className={`p-4 rounded-md ${typeClasses[type]}`} role="alert">
      <strong>{title}</strong>
      <p>{message}</p>
      <button onClick={onClose} className="ml-4 text-sm underline">
        Close
      </button>
    </div>
  );
};

export default Notification;
