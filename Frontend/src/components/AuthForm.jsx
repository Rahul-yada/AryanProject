import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const AuthForm = () => {
  const { login, register, user, logout } = useAuth();
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'register') {
      await register(username, email, password);
    } else {
      await login(email, password);
    }


    setUsername('');
    setEmail('');
    setPassword('');
  };

  if (user?.username) {
    return (
      <div className="mb-4 flex items-center justify-between">
        <p className="text-green-400">
          Logged in as <strong>{user || email}</strong>
        </p>
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-4 flex flex-col sm:flex-row items-center gap-2"
    >
      {mode === 'register' && (
        <input
          className="p-2 rounded text-white bg-gray-700"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      )}
      <input
        className="p-2 rounded text-white bg-gray-700"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        required
      />
      <input
        className="p-2 rounded text-white bg-gray-700"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button
        type="submit"
        className="bg-blue-500 px-4 py-2 rounded text-white"
      >
        {mode === 'login' ? 'Login' : 'Register'}
      </button>
      <button
        type="button"
        className="underline text-sm text-white"
        onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
      >
        {mode === 'login' ? 'Create account' : 'Back to login'}
      </button>
    </form>
  );
};
