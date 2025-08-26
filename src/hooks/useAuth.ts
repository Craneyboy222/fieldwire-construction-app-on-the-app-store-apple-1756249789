import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface AuthState {
  user: { id: string; name: string; email: string } | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/auth/user');
        setAuthState({ user: response.data, loading: false, error: null });
      } catch (error) {
        setAuthState({ user: null, loading: false, error: error.message });
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  return authState;
};