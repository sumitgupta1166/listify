import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-xl font-semibold text-indigo-600">Listify</Link>

          <div className="flex items-center space-x-4">
            {!user && (
              <>
                <Link to="/login" className="text-sm font-medium">Login</Link>
                <Link to="/register" className="text-sm font-medium">Register</Link>
              </>
            )}

            {user && (
              <>
                <span className="text-sm text-slate-600 hidden sm:inline">Hi, {user.name}</span>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">Admin</Link>
                ) : (
                  <Link to="/agent" className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">Agent</Link>
                )}
                <button onClick={onLogout} className="text-sm text-red-500">Logout</button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
