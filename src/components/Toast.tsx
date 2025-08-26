import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

type ToastProps = {
  message: string;
  duration?: number;
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return createPortal(
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded shadow-lg" role="status">
      {message}
    </div>,
    document.body
  );
};

export default Toast;
