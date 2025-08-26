import React from 'react';
import classNames from 'classnames';

type AlertProps = {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
};

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  const alertClasses = classNames('p-4 rounded-md', {
    'bg-green-100 text-green-700': type === 'success',
    'bg-red-100 text-red-700': type === 'error',
    'bg-yellow-100 text-yellow-700': type === 'warning',
    'bg-blue-100 text-blue-700': type === 'info',
  });

  return (
    <div className={alertClasses} role="alert" aria-live="assertive">
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-4 text-sm underline">
          Close
        </button>
      )}
    </div>
  );
};

export default Alert;
