import { useEffect, useState } from 'react';

interface WebSocketState<T> {
  data: T | null;
  error: string | null;
}

export function useWebSocket<T>(url: string) {
  const [state, setState] = useState<WebSocketState<T>>({
    data: null,
    error: null,
  });

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onmessage = (event) => {
      setState({ data: JSON.parse(event.data), error: null });
    };

    socket.onerror = (error) => {
      setState((prev) => ({ ...prev, error: 'WebSocket error' }));
    };

    return () => {
      socket.close();
    };
  }, [url]);

  return state;
}