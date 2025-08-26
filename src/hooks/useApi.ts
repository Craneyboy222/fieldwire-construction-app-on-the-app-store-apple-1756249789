import axios, { AxiosRequestConfig } from 'axios';
import { useState, useCallback } from 'react';

interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>(url: string, config?: AxiosRequestConfig) {
  const [response, setResponse] = useState<ApiResponse<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const fetchData = useCallback(async () => {
    setResponse((prev) => ({ ...prev, loading: true }));
    try {
      const result = await axios.request<T>({ url, ...config });
      setResponse({ data: result.data, loading: false, error: null });
    } catch (error) {
      setResponse({ data: null, loading: false, error: error.message });
    }
  }, [url, config]);

  return { ...response, fetchData };
}