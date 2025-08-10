import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
  const savedToken = localStorage.getItem('token');
  const savedUser = localStorage.getItem('user');

  if (savedToken && savedUser) {
    try {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    } catch (e) {
      console.error('Failed to parse saved user:', e);
      localStorage.removeItem('user');
    }
  }
}, []);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:4000/api/auth/login', {
      email,
      password,
    });


    const { token, username } = res.data; 

    
    setToken(token);
    setUser(res.data); 
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(username));
    navigate('/dashboard');
    
  };

  const register = async (username, email, password) => {
    await axios.post('http://localhost:4000/api/auth/register', {
      username,
      email,
      password,
    });
    await login(email, password);
  };

  const logout = async () => {
    try {
      await axios.post('http://localhost:4000/api/auth/logout', {}, { withCredentials: true });
    } catch (err) {
      console.warn('Logout error:', err.message);
    }

    setToken('');
    setUser(null);
    localStorage.clear();
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, userRole, setUserRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
