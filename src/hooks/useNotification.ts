import { useState } from 'react';

interface Notification {
  title: string;
  options?: NotificationOptions;
}

export function useNotification() {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then((permission) => {
        setPermission(permission);
      });
    }
  };

  const sendNotification = ({ title, options }: Notification) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { requestPermission, sendNotification, permission };
}