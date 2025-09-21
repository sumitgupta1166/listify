import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await register(form);
      navigate('/');
    } catch (error) {
      setErr(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50">
      <div className="max-w-md w-full bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>
        {err && <div className="bg-red-50 text-red-700 p-2 rounded mb-3">{err}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input className="w-full border p-2 rounded" placeholder="Full name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}/>
          <input className="w-full border p-2 rounded" placeholder="Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}/>
          <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})}/>
          <input className="w-full border p-2 rounded" placeholder="Phone (with country code)" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}/>
          <button className="w-full bg-indigo-600 text-white p-2 rounded">Register</button>
        </form>
      </div>
    </div>
  );
}
